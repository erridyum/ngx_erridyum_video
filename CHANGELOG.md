# Changelog

Все заметные изменения проекта. Формат основан на [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/),
версионирование — по [Semantic Versioning](https://semver.org/lang/ru/).

## [Unreleased]

## [1.0.0] - 2026-12-29

Первый публичный релиз шести пакетов для видео-плеера в Angular.

### Added

- **[`@erridyum/ngx-video-core`](https://www.npmjs.com/package/@erridyum/ngx-video-core)** — `VideoService` с сигналами и RxJS-представлениями состояния, `VideoDirective`, типы `VideoState` и `VideoError`, `formatTime` и словарь строк `NGX_VIDEO_I18N`. [Документация](https://erridyum.github.io/ngx_erridyum_video/ru/docs/core/).
- **[`@erridyum/ngx-video-controls`](https://www.npmjs.com/package/@erridyum/ngx-video-controls)** — кнопка Play, регулятор громкости, отображение времени, полноэкранный режим и индикатор буферизации. [Документация](https://erridyum.github.io/ngx_erridyum_video/ru/docs/controls/).
- **[`@erridyum/ngx-video-timeline`](https://www.npmjs.com/package/@erridyum/ngx-video-timeline)** — таймлайн с перемоткой мышью и клавиатурой, превью кадров и маркеры глав. [Документация](https://erridyum.github.io/ngx_erridyum_video/ru/docs/timeline/).
- **[`@erridyum/ngx-video-extras`](https://www.npmjs.com/package/@erridyum/ngx-video-extras)** — оверлей первого запуска, показ ошибок, управление скоростью, клавиатурные сокращения, жесты и рендеринг WebVTT-субтитров. [Документация](https://erridyum.github.io/ngx_erridyum_video/ru/docs/extras/).
- **[`@erridyum/ngx-video-sources`](https://www.npmjs.com/package/@erridyum/ngx-video-sources)** — источники HLS и DASH и переключатель качества. [Документация](https://erridyum.github.io/ngx_erridyum_video/ru/docs/sources/).
- **[`@erridyum/ngx-video-capture`](https://www.npmjs.com/package/@erridyum/ngx-video-capture)** — `CaptureService`, кнопка скриншота и запись клипов; захват кадров, клипов и GIF из играющего видео. [Документация](https://erridyum.github.io/ngx_erridyum_video/ru/docs/capture/).
- **Документация и демо** — сайт с русской и английской версиями, 56 страницами документации, примерами компонентов, пререндером, SEO и переключением языка. [Открыть сайт](https://erridyum.github.io/ngx_erridyum_video/).

### Breaking changes

- Нет: это первый публичный релиз.
