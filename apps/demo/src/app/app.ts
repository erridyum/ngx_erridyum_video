import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';

import { LocaleService } from './i18n/services/locale.service';
import {
  CURRENT_DOCS_VERSION,
  DOCS_VERSIONS,
} from './constants/docs-versions.constants';
import {
  PROJECT_CHANGELOG_URL,
  PROJECT_RELEASES_URL,
} from './constants/project-links.constants';
import type { Locale } from './i18n/types/locale.type';
import { isLocale } from './i18n/utils/is-locale.util';

/** Корневая оболочка сайта: шапка с навигацией и переключателем языка. */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly i18n = inject(LocaleService);
  protected readonly versions = DOCS_VERSIONS;
  protected readonly currentVersion = CURRENT_DOCS_VERSION;
  protected readonly releasesUrl = PROJECT_RELEASES_URL;
  protected readonly changelogUrl = PROJECT_CHANGELOG_URL;
  protected readonly locales: readonly { code: Locale; label: string }[] = [
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
  ];

  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  constructor() {
    // Обычная навигация начинается с верха страницы; переходы к якорям
    // прокручивает DocsPage (там известен загруженный контент).
    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd => event instanceof NavigationEnd,
        ),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        if (!this.router.parseUrl(this.router.url).fragment) {
          // На сервере (пререндер) `defaultView` — заглушка без scrollTo.
          this.document.defaultView?.scrollTo?.({ top: 0 });
        }
      });
  }

  protected changeLocale(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (isLocale(value)) this.i18n.switchLocale(value);
  }

  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.document.getElementById('main')?.focus();
  }
}
