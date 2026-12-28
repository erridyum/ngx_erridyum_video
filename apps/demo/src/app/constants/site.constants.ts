/**
 * Адрес сайта для абсолютных canonical, hreflang, Open Graph и JSON-LD.
 *
 * Сайт живёт на GitHub Pages под подпутём `/ngx_erridyum_video/`, поэтому
 * адрес включает базу и не имеет хвостового слэша: `SeoService` завершает
 * путь косой чертой сам (Pages отдаёт 301 на каталоги без слэша).
 *
 * Значения должны совпадать с `tools/site/site.constants.mjs` (им пользуются
 * генератор документации и `prepare-static`) и с `baseHref` в
 * `apps/demo/project.json`: расхождение ловит `prepare-static` на сборке.
 */
export const SITE_URL = 'https://erridyum.github.io/ngx_erridyum_video';

/**
 * Подпуть сайта без хвостового слэша. С него начинаются ссылки в README,
 * его `DocsPage` отрезает перед клиентским переходом.
 */
export const SITE_BASE = '/ngx_erridyum_video';

/** Имя сайта в метаданных и структурированной разметке. */
export const SITE_NAME = 'ngx-erridyum-video';
