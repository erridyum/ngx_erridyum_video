# Деплой сайта на GitHub Pages

Сайт опубликован: **https://erridyum.github.io/ngx_erridyum_video/** — **GitHub
Pages**, бесплатно для публичного репозитория; домен не покупаем, VPS и GitLab
Pages не используем. Первый деплой — 2026-11-30 из GitHub Actions. Файл фиксирует,
как это устроено и что проверять, чтобы не отлаживать на сайте.

Сайт — статика из `dist/apps/demo/browser`, живёт под подпутём
`/ngx_erridyum_video/`: HTTPS и CDN даёт GitHub, сервер не нужен.

## Что важно

- **Базовый путь.** `baseHref` — `/ngx_erridyum_video/`, `SITE_URL` —
  `https://erridyum.github.io/ngx_erridyum_video` без хвостового слэша. Все
  внутренние ссылки, canonical, hreflang, Open Graph и JSON-LD — с подпутём.
  `routerLink` и `navigateByUrl` добавляют базу сами (`APP_BASE_HREF`), а ссылки
  из README генератор уже пишет с базой — `DocsPage` отрезает её перед переходом.
- **Завершающий слэш.** Pages отдаёт 301 на `/...` для каталогов, поэтому
  canonical/hreflang/sitemap и ссылки из README нормализуются к виду
  `/en/docs/core/`. Адресная строка при клиентском переходе остаётся без слэша
  (`/en/docs/core`): так `Location` и `routerLink` нормализуют путь сами.
  Ссылка без слэша работает, но получает лишний редирект.
- **Пререндер.** 60 статических страниц с `ng-server-context="ssg"`: главные,
  `/docs`, README пакетов и API — в каждой статья, сайдбар и SEO-теги. Демо
  остаются клиентскими, но их каталоги получают shell: прямые ссылки открываются,
  а не отдают 404.
- **404.html.** Pages не умеет rewrite: неизвестный путь отдаёт `404.html` (shell)
  со статусом 404, приложение открывается и уводит на главную — это soft-404,
  осознанное ограничение статического хостинга. Для демо-маршрутов `404.html` не
  нужен: у них есть `index.html`.
- **Файлы.** `docs-content/*.json` отдаются как `application/json`; отсутствующий
  файл — честный 404, иначе `fetch` получит HTML вместо JSON.
- **Кеш.** Управлять `Cache-Control` на Pages нельзя: `index.html` и хешированные
  ассеты кешируются на усмотрение GitHub (короткий TTL). Для immutable-кеша и
  security-заголовков нужен внешний CDN или свой сервер — для запуска не требуется.
- **Лимиты бесплатного Pages:** публичный репозиторий, 1 ГБ опубликованного сайта,
  100 ГБ трафика в месяц, 10 сборок в час. Наш сайт — около 6 МБ.
- **GitLab-зеркало сайт не деплоит:** Pages настроен только в GitHub, GitLab CI
  остаётся проверками.

## Адреса сайта

Локали: `<локаль>` — `ru` или `en`; выбор в выпадающем списке шапки, хранится в
`localStorage`. **Дефолт — `en`**: `/` ведёт на `/en/`; все 28 README переведены.

Адреса ниже — без подпути; полный адрес —
`https://erridyum.github.io/ngx_erridyum_video/<путь>`.

| URL                                   | Что                                     | Источник                                             |
| ------------------------------------- | --------------------------------------- | ---------------------------------------------------- |
| `/<локаль>`                           | главная-витрина: пакеты и быстрый старт | `home/pages`                                         |
| `/<локаль>/docs`                      | обзор: пакеты и кирпичи                 | `docs/pages/docs-index-page`                         |
| `/<локаль>/docs/<пакет>`              | README пакета, обзор (6 страниц)        | `projects/<пакет>/README.md` (+ `.en.md`)            |
| `/<локаль>/docs/<пакет>/<кирпич>`     | кирпич, вкладка «Пример» (22)           | `demos/<пакет>/<кирпич>/pages/`                      |
| `/<локаль>/docs/<пакет>/<кирпич>/api` | кирпич, вкладка «API» (22)              | `projects/<пакет>/src/lib/**/README.md` (+ `.en.md`) |

Навигация — сгенерированный индекс документации: сайдбар по пакетам и кирпичам
без отдельных ссылок «Пример»; у кирпича две вкладки, это разные адреса.

Два уровня README: README пакета (`projects/<pkg>/README.md`) уходит на npm и в
`/docs/<пакет>` (обзор без вкладок), README кирпича
(`projects/<pkg>/src/lib/**/README.md`) — только во вкладку API
`/docs/<пакет>/<кирпич>/api`.

## Где живёт адрес

| Место                                           | Что задаёт                                                   |
| ----------------------------------------------- | ------------------------------------------------------------ |
| `apps/demo/project.json`                        | `baseHref: "/ngx_erridyum_video/"`                           |
| `apps/demo/src/app/constants/site.constants.ts` | `SITE_URL` и `SITE_BASE` для приложения (SEO, ссылки README) |
| `tools/site/site.constants.mjs`                 | те же `SITE_URL`/`SITE_BASE` для Node-скриптов               |
| `tools/docs/generate.mjs`                       | `SITE_BASE` — ссылки в README-страницах                      |
| `docs:pack`                                     | `SITE_URL` из окружения — ссылки в npm-README                |
| workflow `deploy`                               | ничего: готовый `dist` из build-джобы                        |

При переименовании репозитория правятся `baseHref` и обе пары констант.
`prepare-static` сверяет собранный `base href`, canonical, hreflang, `og:url` и
JSON-LD каждой пререндеренной страницы с `tools/site/site.constants.mjs` и падает
при расхождении — забытая правка видна на сборке, а не на сайте.

## Сборка

```sh
npm ci
npx nx run demo:build
node tools/site/prepare-static.mjs
```

`prepare-static` обязателен и делает из артефакта сайт для Pages:

- копирует SPA-shell `index.csr.html` в `index.html` (Angular с серверной точкой
  входа называет shell иначе, а статике нужен `index.html`);
- раскладывает shell по каталогам клиентских маршрутов демо (44 каталога);
- кладёт `404.html` — тот же shell для неизвестных путей;
- добавляет `.nojekyll`, чтобы Pages не обрабатывал сайт Jekyll;
- собирает `sitemap.xml` (60 адресов с базой и слэшем) и `robots.txt` с `Sitemap:`;
- проверяет `base href`, canonical, hreflang, `og:url` и JSON-LD на всех 60
  страницах и печатает числа: 44 каталога демо, 60 пререндеренных страниц.

Пререндеренные страницы не трогает. Артефакт деплоя — `dist/apps/demo/browser`,
серверный бандл в прод не уезжает.

## Локальный сервер под подпутём

Pages эмулирует цель `demo:serve-pages` — Node-сервер без зависимостей
(`tools/site/serve-pages.mjs`): префикс `/ngx_erridyum_video/`, каталоги через
`index.html`, каталог без слэша — 301, неизвестный путь — `404.html` со статусом
404, `docs-content/*.json` — `application/json`. Она заменяет `serve-static`,
который отдаёт сайт с базой `/` и для Pages не подходит.

```sh
npx nx run demo:serve-pages --port=4300   # сам соберёт демо и статику
curl -I http://localhost:4300/ngx_erridyum_video/en/docs/core/
```

Отдельно проверено `nx serve` под `baseHref`: dev-сервер берёт `servePath` из
`baseHref` и отдаёт под подпутём и ассеты, и `docs-content`; для проверки
артефакта всё равно нужен `serve-pages`.

## Деплой

Джоба `deploy` в `.github/workflows/ci.yml` — после зелёного `build`, только на
push в `master`. Артефакт `dist` приходит из build-джобы, `npm ci` в деплое не
нужен: `prepare-static` — это Node без зависимостей. Все джобы — на Node 24 LTS:
`setup-node@v7` ставит её и в сборку, и в деплое, а действия последних мажоров
(`checkout@v7`, `artifact@v7/v8`, `pages@v5/v6`) объявляют `runs.using: node24`,
поэтому предупреждений об устаревшей Node в логах нет.

```yaml
deploy:
  needs: [build]
  if: github.event_name == 'push' && github.ref == 'refs/heads/master'
  permissions:
    contents: read
    pages: write
    id-token: write
  environment:
    name: github-pages
    url: ${{ steps.deployment.outputs.page_url }}
  concurrency:
    group: pages
    cancel-in-progress: false
  steps:
    - uses: actions/checkout@v7
    - uses: actions/setup-node@v7
      with:
        node-version: 24
    - uses: actions/download-artifact@v8
      with:
        name: dist
        path: dist
    - run: node tools/site/prepare-static.mjs
    - uses: actions/configure-pages@v6
    - uses: actions/upload-pages-artifact@v5
      with:
        path: dist/apps/demo/browser
        include-hidden-files: true
    - id: deployment
      uses: actions/deploy-pages@v5
```

`checkout` нужен, чтобы взять `tools/site/prepare-static.mjs` и его константы;
`contents: read` обязателен в джобе, потому что `permissions` на уровне джобы
заменяют общие. `include-hidden-files: true` тоже обязателен:
`upload-pages-artifact` с v5 по умолчанию исключает скрытые файлы, а `.nojekyll`
скрытый.
`concurrency.group: pages` выстраивает деплои в очередь: параллельные публикации в
Pages не нужны.

Pages включён вручную: Settings → Pages → Build and deployment → Source:
**GitHub Actions**. Секретов и отдельного токена нет. Пока Pages выключен,
`configure-pages` падает, а остальные джобы зелёные. Откат — перезапуск старого
запуска workflow (или деплой коммита до правки): Pages хранит историю деплоев.
GitLab-пайплайн деплой не дублирует.

## Проверка после деплоя

```sh
SITE=https://erridyum.github.io/ngx_erridyum_video

curl -I "$SITE/"                                  # 200, shell (index.html)
curl -I "$SITE/en/"                               # 200, пререндеренный HTML
curl -I "$SITE/ru/"                               # 200, пререндеренный HTML
curl -I "$SITE/en/docs/"                          # 200, обзор документации
curl -I "$SITE/en/docs/core/"                     # 200, README пакета
curl -I "$SITE/en/docs/controls/play-button/api/" # 200, API-справка
curl -I "$SITE/en/docs/controls/play-button/"     # 200, shell (демо)
curl -I "$SITE/docs-content/en/core.json"         # 200, application/json
curl -I "$SITE/docs-content/en/missing.json"      # 404
curl -I "$SITE/no-such-page"                      # 404 + 404.html (SPA)
curl -I "$SITE/sitemap.xml"                       # 200
curl -I "$SITE/robots.txt"                        # 200
```

Дополнительно:

- canonical в HTML — `https://erridyum.github.io/ngx_erridyum_video/en/docs/core/`;
- hreflang `en`/`ru`/`x-default` — с подпутём и слэшем;
- в статье — текст README, сайдбар с пакетами, `ng-state` с `docs-index` и
  `docs-page`;
- ссылка без слэша (`/en/docs/core`) даёт 301 на слэш — это нормально, внутренние
  ссылки уже со слэшем;
- в консоли нет ошибок hydration (`NG05xx`).

## Что осталось на потом

- Свой домен (платно): `CNAME` в артефакте, DNS, `baseHref` → `/`, `SITE_URL` без
  подпути, генератор без `SITE_BASE`, 301 со старого адреса. Отдельная задача.
- Кеш и security-заголовки: только внешний CDN или свой сервер.
