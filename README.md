# ngx-video

Headless-библиотеки для видео-плеера в Angular. Не монолит, а набор «кирпичей»:
каждый пакет решает одну задачу, не навязывает разметку и стили и собирается в плеер
любой сложности — от одной кнопки Play до собственного таймлайна с превью кадров.

**Сайт:** [живые демо и документация](https://erridyum.github.io/ngx_erridyum_video/) —
[русская версия](https://erridyum.github.io/ngx_erridyum_video/ru/docs/) ·
[English](https://erridyum.github.io/ngx_erridyum_video/en/docs/).

Философия проекта:

- **Один кирпич — один npm-пакет.**
- **Состояние — сигналы, потоки — RxJS.** Публичный API сервисов существует в двух
  представлениях, всегда согласованных.
- **Стилизация без навязывания.** CSS-переменные, `customClass` и `ng-template` вместо
  жёстких стилей.
- **Доступность — часть API**, а не опция.

## Пакеты

| Пакет                          | Версия | Статус   | Что внутри                                                                                                                                                     |
| ------------------------------ | ------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@erridyum/ngx-video-core`     | 1.0.0  | ✅ готов | `VideoService`, `VideoDirective`, типы состояния, `formatTime`                                                                                                 |
| `@erridyum/ngx-video-controls` | 1.0.0  | ✅ готов | `PlayButtonComponent`, `VolumeSliderComponent`, `TimeDisplayComponent`, `FullscreenButtonComponent`, `BufferingIndicatorComponent`                             |
| `@erridyum/ngx-video-timeline` | 1.0.0  | ✅ готов | `TimelineComponent`, `TimelinePreviewComponent`, `ChapterMarkersComponent`                                                                                     |
| `@erridyum/ngx-video-extras`   | 1.0.0  | ✅ готов | `ClickToPlayOverlayComponent`, `ErrorDisplayComponent`, `SpeedControlComponent`, `KeyboardShortcutsDirective`, `GestureDirective`, `SubtitleRendererComponent` |
| `@erridyum/ngx-video-sources`  | 1.0.0  | ✅ готов | `HlsSourceDirective`, `DashSourceDirective`, `QualitySwitcherComponent`                                                                                        |
| `@erridyum/ngx-video-capture`  | 1.0.0  | 💰 PRO   | `CaptureService` (готов), `ScreenshotButtonComponent` (готов), `ClipRecorderComponent` (готов)                                                                 |

Пакеты пока не опубликованы в npm: готовится версия `1.0.0`. Внутри монорепо они
подключаются через `paths` в `tsconfig.base.json`.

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

| Скрипт                                     | Что делает                                                       |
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
│   ├── capture/       ← @erridyum/ngx-video-capture (PRO)
│   ├── extras/        ← @erridyum/ngx-video-extras
│   ├── sources/       ← @erridyum/ngx-video-sources
│   └── timeline/      ← @erridyum/ngx-video-timeline
├── apps/
│   └── demo/          ← сайт-документация и живые примеры (пререндер из README)
├── CONTEXT.md         ← рабочий документ проекта (не версионируется)
├── nx.json
├── tsconfig.base.json ← paths пакетов для локальной разработки
└── package.json
```

Каждый пакет устроен одинаково: слои `components/`, `directives/`, `services/`,
`types/`, `utils/` внутри `src/lib`, баррелы `index.ts` и публичный API через
`src/index.ts`. Подробнее — в README соответствующих пакетов.

## Документация

- [@erridyum/ngx-video-core](projects/core/README.md) — сервис, директива, типы, утилиты.
- [@erridyum/ngx-video-controls](projects/controls/README.md) — готовые контролы плеера.
- [@erridyum/ngx-video-capture](projects/capture/README.md) — захват кадров, запись клипов и GIF (PRO).
- [@erridyum/ngx-video-extras](projects/extras/README.md) — дополнительные кирпичи: оверлей первого запуска и другие.
- [@erridyum/ngx-video-sources](projects/sources/README.md) — источники потокового видео: HLS через hls.js и DASH через dash.js.
- [@erridyum/ngx-video-timeline](projects/timeline/README.md) — таймлайн, превью кадров и главы.
- [docs/roadmap.md](docs/roadmap.md) — план; [docs/architecture.md](docs/architecture.md) — структура; [docs/conventions.md](docs/conventions.md) — правила кода.
- `CONTEXT.md` — короткая локальная точка входа для нового чата. В git не входит;
  подробности вынесены в `docs/`.

## Лицензия

MIT. Файл [LICENSE](LICENSE) распространяется на все пакеты экосистемы.

Автор: erridyum.
