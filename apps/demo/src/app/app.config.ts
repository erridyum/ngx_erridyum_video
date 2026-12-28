import {
  ApplicationConfig,
  computed,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import {
  NGX_VIDEO_I18N,
  NGX_VIDEO_I18N_EN,
  NGX_VIDEO_I18N_RU,
  type NgxVideoI18n,
} from '@erridyum/ngx-video-core';

import { LocaleService } from './i18n/services/locale.service';
import type { Locale } from './i18n/types/locale.type';
import { appRoutes } from './app.routes';

/**
 * Словари строк библиотеки для локалей сайта.
 *
 * Библиотека не знает о языках: приложение само выбирает словарь. Для новой
 * локали сайта добавьте её перевод и запись в эту таблицу.
 */
const VIDEO_I18N_BY_LOCALE: Readonly<Record<Locale, NgxVideoI18n>> = {
  ru: NGX_VIDEO_I18N_RU,
  en: NGX_VIDEO_I18N_EN,
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    // Прокрутку ведём сами: встроенный anchorScrolling игнорирует
    // scroll-margin-top, а scrollPositionRestoration сбрасывает позицию
    // после ручной прокрутки к якорю.
    provideRouter(appRoutes, withComponentInputBinding()),
    {
      provide: NGX_VIDEO_I18N,
      useFactory: (locale: LocaleService) =>
        computed(() => VIDEO_I18N_BY_LOCALE[locale.locale()]),
      deps: [LocaleService],
    },
  ],
};
