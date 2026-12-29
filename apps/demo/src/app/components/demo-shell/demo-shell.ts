import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
} from '@angular/core';
import { Router } from '@angular/router';

import { DEMO_GROUPS } from '../../constants/demo-groups.constants';
import { SITE_NAME } from '../../constants/site.constants';
import { DocsLayoutComponent } from '../../docs/components/docs-layout/docs-layout';
import { DocsTabsComponent } from '../../docs/components/docs-tabs/docs-tabs';
import { LocaleService } from '../../i18n/services/locale.service';
import { SeoService } from '../../services/seo.service';

/**
 * Каркас страницы примера: заголовок компонента, описание, ответственности
 * и слот «демо». Вкладки «Пример» и «API» даёт `app-docs-tabs`.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-demo-shell',
  imports: [DocsLayoutComponent, DocsTabsComponent],
  templateUrl: './demo-shell.html',
  styleUrl: './demo-shell.scss',
})
export class DemoShellComponent {
  readonly title = input.required<string>();
  readonly pkg = input.required<string>();
  readonly selector = input<string>('');
  readonly useCases = input.required<readonly string[]>();

  protected readonly i18n = inject(LocaleService);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  /**
   * Пакет и кирпич из URL:
   * `/<локаль>/docs/<пакет>/<кирпич>`.
   */
  protected readonly route = this.parseRoute();

  constructor() {
    effect(() => {
      const title = this.title();
      const locale = this.i18n.locale();
      const base = `/${locale}/docs`;
      const { pkg, brick } = this.route;
      const pkgTitle =
        DEMO_GROUPS.find((group) => group.id === pkg)?.title ?? pkg;

      this.seo.apply({
        title: `${title} — ${SITE_NAME}`,
        description: this.useCases().join(' '),
        type: 'webpage',
        breadcrumbs: [
          { name: this.i18n.t('navHome'), path: `/${locale}` },
          { name: this.i18n.t('docsTitle'), path: base },
          { name: pkgTitle, path: `${base}/${pkg}` },
          { name: title, path: `${base}/${pkg}/${brick}` },
        ],
      });
    });
  }

  private parseRoute(): { pkg: string; brick: string } {
    const [pathname] = this.router.url.split(/[?#]/);
    const [, , pkg = '', brick = ''] = pathname.split('/').filter(Boolean);

    return { pkg, brick };
  }
}
