import type { UiStrings } from '../interfaces/ui-strings.interface';
import type { Locale } from '../types/locale.type';

/**
 * Словарь UI-строк сайта. Без `@angular/localize`: строк немного, обе локали
 * лежат рядом и проверяются типами. Контент README переводится отдельно —
 * файлами `README.en.md`.
 */
export const UI_STRINGS = {
  ru: {
    siteName: 'ngx-erridyum-video',
    siteDescription:
      'Angular-библиотеки для видео-плеера: состояние, контролы, таймлайн, HLS/DASH, жесты, субтитры и захват видео.',
    skipToContent: 'Перейти к содержимому',
    mainNav: 'Основная навигация',
    navHome: 'Главная',
    navDocs: 'Документация',
    overview: 'Обзор',
    version: 'Версия',
    language: 'Язык',
    tabsNav: 'Разделы страницы',
    example: 'Пример',
    api: 'API',
    codeTitle: 'Код примера',
    localizationTitle: 'Локализация',
    liveDemo: 'Демо',
    selector: 'Селектор',
    whenToUse: 'Когда использовать',
    demosTitle: 'ngx-erridyum-video — примеры',
    demosSubtitle:
      'Компоненты, директивы и сервисы ngx-erridyum-video: у каждого — рабочий пример и API-справка, собранная из README.',
    docsTitle: 'Документация',
    docsSubtitle:
      'Обзоры пакетов и API-справка входящих в них компонентов, директив и сервисов. Страницы собираются из README на этапе сборки сайта.',
    onThisPage: 'На этой странице',
    translationFallback:
      'Английский перевод ещё не готов — показан русский оригинал.',
    notFound: 'Страница не найдена',
    loading: 'Загружаем…',
    loadError:
      'Не удалось загрузить страницу. Обновите страницу и попробуйте снова.',
    footerCopyright: '© 2026 ngx-erridyum-video · MIT',
  },
  en: {
    siteName: 'ngx-erridyum-video',
    siteDescription:
      'Angular libraries for a video player: state, controls, timeline, HLS/DASH, gestures, subtitles and video capture.',
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    navHome: 'Home',
    navDocs: 'Docs',
    overview: 'Overview',
    version: 'Version',
    language: 'Language',
    tabsNav: 'Page sections',
    example: 'Example',
    api: 'API',
    codeTitle: 'Code example',
    localizationTitle: 'Localization',
    liveDemo: 'Live demo',
    selector: 'Selector',
    whenToUse: 'When to use',
    demosTitle: 'ngx-erridyum-video live examples',
    demosSubtitle:
      'Components, directives, and services of the ngx-erridyum-video ecosystem: each one has a live example and an API reference generated from its README.',
    docsTitle: 'Documentation',
    docsSubtitle:
      'Package overviews and API reference for their components, directives, and services. Pages are generated from README files at build time.',
    onThisPage: 'On this page',
    translationFallback:
      'The English translation is not ready yet. Showing the Russian original.',
    notFound: 'Page not found',
    loading: 'Loading…',
    loadError: 'Could not load the page. Refresh the page and try again.',
    footerCopyright: '© 2026 ngx-erridyum-video · MIT',
  },
} as const satisfies Record<Locale, UiStrings>;
