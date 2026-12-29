import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

import { CURRENT_DOCS_VERSION } from '../../../constants/docs-versions.constants';
import { DEMO_GROUPS } from '../../../constants/demo-groups.constants';
import {
  LICENSE_URL,
  NPM_PACKAGE_URL,
  PROJECT_REPOSITORY_URL,
} from '../../../constants/project-links.constants';
import { SITE_BASE, SITE_NAME } from '../../../constants/site.constants';
import { LocaleService } from '../../../i18n/services/locale.service';
import { SeoService } from '../../../services/seo.service';
import { splitOnce } from '../../../utils/split-once.util';
import { DocsLayoutComponent } from '../../components/docs-layout/docs-layout';
import { DocsTabsComponent } from '../../components/docs-tabs/docs-tabs';
import type { DocsPageData } from '../../interfaces/docs-page-data.interface';
import type { DocsTocGroup } from '../../interfaces/docs-toc-group.interface';
import { decodeFragment } from '../../utils/decode-fragment.util';

/**
 * Страница документации: обзор пакета `/docs/<пакет>` и API-справка кирпича
 * `/docs/<пакет>/<кирпич>/api`. Вкладки «Пример» и «API» есть только у кирпича.
 *
 * HTML приходит из resolver'а: на сборке — из сгенерированного серверного
 * модуля, в браузере — из `TransferState` после пререндера или из JSON-ассета
 * при клиентском переходе. Поэтому статья готова к первому рендеру и hydration
 * не находит расхождений.
 *
 * `bypassSecurityTrustHtml` используется осознанно: генератор экранирует сырой
 * HTML из README и сам собирает разметку, а стандартная очистка Angular
 * вырезала бы `id` заголовков — без них не работают якоря.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-docs-page',
  imports: [DocsLayoutComponent, DocsTabsComponent, RouterLink],
  templateUrl: './docs-page.html',
  styleUrl: './docs-page.scss',
})
export class DocsPage {
  readonly locale = input.required<string>();
  readonly pkg = input.required<string>();
  readonly brick = input('');
  /** Страница из resolver'а: статья есть до первого рендера. */
  readonly docsPage = input<DocsPageData | null>(null);

  protected readonly i18n = inject(LocaleService);
  private readonly seo = inject(SeoService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  /** Оглавление: H2 собираем в группы вместе с вложенными H3. */
  protected readonly tocGroups = computed<readonly DocsTocGroup[]>(() => {
    const groups: DocsTocGroup[] = [];
    let current: DocsTocGroup | null = null;

    for (const heading of this.docsPage()?.headings ?? []) {
      if (heading.level === 2) {
        current = { heading, children: [] };
        groups.push(current);
        continue;
      }

      if (heading.level === 3 && current) {
        current.children.push(heading);
      }
    }

    return groups;
  });

  protected readonly safeHtml = computed<SafeHtml | string>(() => {
    const page = this.docsPage();

    return page ? this.sanitizer.bypassSecurityTrustHtml(page.html) : '';
  });

  protected readonly packageGroup = computed(() =>
    DEMO_GROUPS.find((group) => group.id === this.pkg()),
  );

  constructor() {
    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd => event instanceof NavigationEnd,
        ),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.scrollToFragment());

    // Данные приходят resolver'ом, но DOM ещё не отрисован: якорь ищем после
    // первого рендера. На сервере колбэк не выполняется.
    afterNextRender(() => this.scrollToFragment());

    effect(() => {
      const doc = this.docsPage();
      if (!doc) return;

      const locale = this.i18n.locale();
      const base = `/${locale}/docs`;
      const brick = this.brick();
      const pkg = this.pkg();
      const group = this.packageGroup();
      const pkgTitle = group?.title ?? pkg;
      const breadcrumbs = [
        { name: this.i18n.t('navHome'), path: `/${locale}` },
        { name: this.i18n.t('docsTitle'), path: base },
      ];

      if (brick) {
        breadcrumbs.push({ name: pkgTitle, path: `${base}/${pkg}` });
        breadcrumbs.push({
          name: `${doc.title} ${this.i18n.t('api')}`,
          path: `${base}/${pkg}/${brick}/api`,
        });
      } else {
        breadcrumbs.push({ name: pkgTitle, path: `${base}/${pkg}` });
      }

      this.seo.apply({
        title: brick
          ? `${doc.title} API — ${SITE_NAME}`
          : `${doc.title} — ${SITE_NAME}`,
        description: doc.description,
        type: !brick && group ? 'software' : 'article',
        breadcrumbs,
        softwareSourceCode:
          !brick && group
            ? {
                name: group.pkg,
                version: CURRENT_DOCS_VERSION,
                license: LICENSE_URL,
                codeRepository: `${PROJECT_REPOSITORY_URL}/tree/master/projects/${group.id}`,
                sameAs: this.packageNpmUrl(group.pkg),
              }
            : undefined,
      });
    });
  }

  /** Ссылка на пакет в npm. */
  protected packageNpmUrl(pkg: string): string {
    return `${NPM_PACKAGE_URL}/${pkg}`;
  }

  /** Оглавление: тот же якорь, но без перезагрузки страницы. */
  protected onTocClick(event: MouseEvent, id: string): void {
    event.preventDefault();
    const path = splitOnce(this.router.url, '#')[0];
    void this.router.navigateByUrl(`${path}#${id}`, { replaceUrl: true });
    this.document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }

  /** Внутренние ссылки из README ведут через роутер, а не перезагрузкой. */
  protected onContentClick(event: MouseEvent): void {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const anchor = target.closest('a');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

    const href = anchor.getAttribute('href');
    if (!href) return;

    if (href.startsWith('#')) {
      event.preventDefault();
      const path = splitOnce(this.router.url, '#')[0];
      void this.router.navigateByUrl(`${path}${href}`, { replaceUrl: true });
      this.scrollToFragment();
      return;
    }

    if (href.startsWith('/')) {
      event.preventDefault();
      void this.router.navigateByUrl(this.normalizeContentHref(href));
    }
  }

  /**
   * Приводит ссылку из README к виду, который понимает роутер.
   *
   * Ссылки собраны с подпутём GitHub Pages (`/ngx_erridyum_video/en/docs/core/`),
   * а `routerLink` добавляет базу сам, поэтому префикс отрезаем. Завершающий
   * слэш тоже убираем: `navigateByUrl` парсит строку без нормализации
   * `Location` (она срезает слэш только при переходах по адресу), и пустой
   * последний сегмент `/en/docs/core/` не находит маршрут. На своём домене
   * без подпути `SITE_BASE` пустой — слэш всё равно нормализуется.
   */
  private normalizeContentHref(href: string): string {
    const [pathAndQuery, hash = ''] = splitOnce(href, '#');
    const [rawPathname, query = ''] = splitOnce(pathAndQuery, '?');
    const pathname = rawPathname.startsWith(`${SITE_BASE}/`)
      ? rawPathname.slice(SITE_BASE.length)
      : rawPathname;
    const normalized = pathname.replace(/\/+$/, '') || '/';

    return `${normalized}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
  }

  private scrollToFragment(): void {
    const [, hash = ''] = splitOnce(this.router.url, '#');
    if (!hash) return;

    this.document
      .getElementById(decodeFragment(hash))
      ?.scrollIntoView({ block: 'start' });
  }
}
