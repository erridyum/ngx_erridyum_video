/**
 * Адрес сайта на GitHub Pages — один источник для Node-скриптов.
 *
 * Приложение берёт те же значения из `apps/demo/src/app/constants/site.constants.ts`:
 * в браузер Node-модуль не попадёт, а дублировать адрес в двух местах проще,
 * чем тащить TypeScript в скрипты. `prepare-static` сверяет собранный
 * `base href` и canonical каждой пререндеренной страницы с этими значениями и
 * падает при расхождении, поэтому забытая правка видна сразу на сборке.
 *
 * При переименовании репозитория меняются: `SITE_URL` и `SITE_BASE` здесь,
 * они же в `site.constants.ts`, и `baseHref` в `apps/demo/project.json`.
 */

/** Адрес сайта без хвостового слэша: canonical, hreflang, Open Graph, sitemap. */
export const SITE_URL = 'https://erridyum.github.io/ngx_erridyum_video';

/**
 * Подпуть сайта без хвостового слэша. Это префикс ссылок из README
 * (`/ngx_erridyum_video/en/docs/core/`) и значение `baseHref` без слэша.
 */
export const SITE_BASE = '/ngx_erridyum_video';
