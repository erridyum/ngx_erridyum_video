# ngx-erridyum-video

[![CI](https://github.com/erridyum/ngx_erridyum_video/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/erridyum/ngx_erridyum_video/actions/workflows/ci.yml)
[![Лицензия: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Headless-библиотеки для видео-плеера в Angular. Не монолит, а набор пакетов:
каждый пакет решает одну задачу, не навязывает разметку и стили и собирается в плеер
любой сложности — от одной кнопки Play до собственного таймлайна с превью кадров.

**Сайт:** [демо и документация](https://erridyum.github.io/ngx_erridyum_video/) —
[русская версия](https://erridyum.github.io/ngx_erridyum_video/ru/docs/) ·
[English](https://erridyum.github.io/ngx_erridyum_video/en/docs/).

**Релизы:** [GitHub Releases](https://github.com/erridyum/ngx_erridyum_video/releases) · [CHANGELOG](CHANGELOG.md).

Философия проекта:

- **Один пакет — одна задача.**
- **Состояние — сигналы, потоки — RxJS.** Публичный API сервисов существует в двух
  представлениях, всегда согласованных.
- **Стилизация без навязывания.** CSS-переменные, `customClass` и `ng-template`
  (где предусмотрено) вместо жёстких стилей.
- **Доступность — часть API**, а не опция.
- **Локализация — часть API.** Подписи, ARIA-тексты и ошибки идут через общий
  словарь: английский по умолчанию, русский готов, свой язык добавляется объектом
  или частичными переопределениями.

## Пакеты

| Пакет                                                                                        | Версия                                                                                                                                     | Что внутри                                                                                                                                                     |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@erridyum/ngx-video-core`](https://www.npmjs.com/package/@erridyum/ngx-video-core)         | [![npm-версия](https://img.shields.io/npm/v/@erridyum/ngx-video-core.svg)](https://www.npmjs.com/package/@erridyum/ngx-video-core)         | `VideoService`, `VideoDirective`, типы состояния, `formatTime`, словарь строк `NGX_VIDEO_I18N`                                                                 |
| [`@erridyum/ngx-video-controls`](https://www.npmjs.com/package/@erridyum/ngx-video-controls) | [![npm-версия](https://img.shields.io/npm/v/@erridyum/ngx-video-controls.svg)](https://www.npmjs.com/package/@erridyum/ngx-video-controls) | `PlayButtonComponent`, `VolumeSliderComponent`, `TimeDisplayComponent`, `FullscreenButtonComponent`, `BufferingIndicatorComponent`                             |
| [`@erridyum/ngx-video-timeline`](https://www.npmjs.com/package/@erridyum/ngx-video-timeline) | [![npm-версия](https://img.shields.io/npm/v/@erridyum/ngx-video-timeline.svg)](https://www.npmjs.com/package/@erridyum/ngx-video-timeline) | `TimelineComponent`, `TimelinePreviewComponent`, `ChapterMarkersComponent`                                                                                     |
| [`@erridyum/ngx-video-extras`](https://www.npmjs.com/package/@erridyum/ngx-video-extras)     | [![npm-версия](https://img.shields.io/npm/v/@erridyum/ngx-video-extras.svg)](https://www.npmjs.com/package/@erridyum/ngx-video-extras)     | `ClickToPlayOverlayComponent`, `ErrorDisplayComponent`, `SpeedControlComponent`, `KeyboardShortcutsDirective`, `GestureDirective`, `SubtitleRendererComponent` |
| [`@erridyum/ngx-video-sources`](https://www.npmjs.com/package/@erridyum/ngx-video-sources)   | [![npm-версия](https://img.shields.io/npm/v/@erridyum/ngx-video-sources.svg)](https://www.npmjs.com/package/@erridyum/ngx-video-sources)   | `HlsSourceDirective`, `DashSourceDirective`, `QualitySwitcherComponent`                                                                                        |
| [`@erridyum/ngx-video-capture`](https://www.npmjs.com/package/@erridyum/ngx-video-capture)   | [![npm-версия](https://img.shields.io/npm/v/@erridyum/ngx-video-capture.svg)](https://www.npmjs.com/package/@erridyum/ngx-video-capture)   | `CaptureService`, `ScreenshotButtonComponent`, `ClipRecorderComponent`                                                                                         |

## Требования

- **Angular 22+**, **RxJS 7.8+** — для использования пакетов.
- **Node 24+** (LTS), **npm 11+** — для разработки.
- **Nx 24** — сборка и запуск задач.

## Разработка

```sh
npm install

npm start          # демо-песочница в watch-режиме (nx serve demo)
npm run build:all  # сборка всех пакетов
npm run lint       # линт всех проектов
npm run verify     # lint + build по всем проектам
```

### Скрипты

| Скрипт                                     | Что умеет                                                        |
| ------------------------------------------ | ---------------------------------------------------------------- |
| `npm start`                                | dev-сервер демо-песочницы                                        |
| `npm run build`                            | сборка демо-приложения                                           |
| `npm run build:all`                        | сборка всех проектов (`nx run-many --target=build`)              |
| `npm run lint` / `npm run lint:all`        | линт всех проектов                                               |
| `npm run lint:fix`                         | линт с автоисправлениями                                         |
| `npm run lint-staged:fix`                  | линт и фиксы только для staged-файлов (`lint-staged --relative`) |
| `npm run affected:build` / `affected:lint` | задачи только для затронутых проектов                            |
| `npm run format:check` / `format:write`    | проверка и применение Prettier                                   |
| `npm run verify`                           | `lint + build` по всем проектам                                  |
| `npm run verify:affected`                  | `lint + build` только для затронутых                             |

Полезные команды Nx напрямую:

```sh
npx nx build core
npx nx build controls
npx nx lint controls
npx nx graph                 # граф проектов
npx nx show project controls # список целей проекта
```

Pre-commit-хук (`husky` + `lint-staged`) прогоняет линтер только по staged-файлам
через `nx affected --target=lint --fix --files`.

## Структура репозитория

```
ngx-erridyum-video/
├── projects/
│   ├── core/          ← @erridyum/ngx-video-core
│   ├── controls/      ← @erridyum/ngx-video-controls
│   ├── capture/       ← @erridyum/ngx-video-capture
│   ├── extras/        ← @erridyum/ngx-video-extras
│   ├── sources/       ← @erridyum/ngx-video-sources
│   └── timeline/      ← @erridyum/ngx-video-timeline
├── apps/
│   └── demo/          ← сайт-документация и примеры (пререндер из README)
├── CONTEXT.md         ← рабочий документ проекта (не версионируется)
├── nx.json
├── tsconfig.base.json ← paths пакетов для локальной разработки
└── package.json
```

Пакеты используют общие слои `components/`, `directives/`, `services/`, `types/` и
`utils/` внутри `src/lib`, но набор слоёв зависит от пакета. Публичный API идёт
через `src/index.ts`. Подробнее — в README соответствующих пакетов.

## Документация

- [@erridyum/ngx-video-core](projects/core/README.md) — сервис, директива, типы, утилиты.
- [@erridyum/ngx-video-controls](projects/controls/README.md) — готовые контролы плеера.
- [@erridyum/ngx-video-capture](projects/capture/README.md) — захват кадров, запись клипов и GIF.
- [@erridyum/ngx-video-extras](projects/extras/README.md) — оверлей первого запуска, ошибки, скорость, клавиатура, жесты и субтитры.
- [@erridyum/ngx-video-sources](projects/sources/README.md) — источники потокового видео: HLS через hls.js и DASH через dash.js.
- [@erridyum/ngx-video-timeline](projects/timeline/README.md) — таймлайн, превью кадров и главы.
- [docs/roadmap.md](docs/roadmap.md) — план; [docs/architecture.md](docs/architecture.md) — структура; [docs/conventions.md](docs/conventions.md) — правила кода.
- `CONTEXT.md` — короткая локальная точка входа для нового чата. В git не входит;
  подробности вынесены в `docs/`.

## Лицензия

MIT. Файл [LICENSE](LICENSE) распространяется на все пакеты экосистемы.

Автор: erridyum.
