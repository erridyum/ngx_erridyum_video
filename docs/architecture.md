# Архитектура проекта

> Справочник. Точка входа — `CONTEXT.md`. Читать при проектировании структуры, нового пакета или кирпича.

## 1. О проекте

Экосистема Angular-библиотек для видео-плеера под брендом `@erridyum/ngx-video-*`.

**Философия:** набор переиспользуемых «кирпичей» (компонентов, директив, сервисов),
из которых разработчик собирает кастомный плеер любой сложности.

**Целевая аудитория:** Angular-разработчики, которые строят:

- стриминговые сервисы,
- LMS и образовательные платформы,
- приложения с обработкой видео,
- кастомные плееры со своим дизайном.

**Отличие от конкурентов:** в Angular-экосистеме нет качественных headless-решений
для видео. Video.js и Shaka Player — это React/jQuery-наследие с кривой типизацией.
Мы занимаем пустую нишу нативными Angular-кирпичами.

**Принципы:**

1. Каждая категория кирпичей (`core`, `controls`, `timeline`, …) — отдельный
   npm-пакет; внутри пакета — независимые кирпичи.
2. Компоненты с разметкой стилизуются через CSS-переменные + `customClass`
   (+ `ng-template`, где уместно); директивы без разметки стилей не имеют.
3. Никаких жёстких стилей, никаких навязанных макетов.
4. Standalone components, signals + RxJS, современный Angular.

---

## 2. Стек и инструменты

- **Angular 22.3+** (standalone components, signals, `input()`/`output()`)
- **TypeScript 6+** (в репозитории `~6.0.3`)
- **RxJS 7+** (для потоков событий и операторов)
- **Nx 24+** монорепозиторий
- **SCSS** для стилей
- **npm** для публикации (scope: `@erridyum`)
- **ESLint** для линтинга (уже настроен Nx)

---

## 3. Архитектура монорепо

```
ngx-erridyum-video/               ← корень (имя папки на компе)
├── CONTEXT.md                    ← локальная точка входа
├── package.json                  ← корневой (name: ngx-erridyum-video)
├── nx.json
├── tsconfig.base.json
├── projects/
│   ├── core/                     → @erridyum/ngx-video-core
│   ├── controls/                 → @erridyum/ngx-video-controls
│   ├── timeline/                 → @erridyum/ngx-video-timeline
│   ├── extras/                   → @erridyum/ngx-video-extras
│   ├── sources/                  → @erridyum/ngx-video-sources
│   └── capture/                  → @erridyum/ngx-video-capture
└── apps/
    └── demo/                     ← демо-сайт + песочница
```

### Граф зависимостей пакетов

```
controls ─┐
timeline ─┤
extras ───┼──→ core (фундамент; сам ни от кого не зависит)
sources ──┤
capture ──┘
```

Все пакеты, кроме core, **ссылаются** на core через peerDependencies, а не включают его код; пакеты не зависят друг от друга.
Установка пользователем: `npm install @erridyum/ngx-video-controls` автоматически тянет core.

### Демо-приложение

Сайт — одно SPA. Раздел `/docs` — справочник: слева сайдбар с пакетами и
кирпичами, справа статья. У страницы пакета вкладок нет — это обзор пакета.
У страницы кирпича две вкладки — «Пример» и «API», это разные адреса, поэтому
вкладку можно дать ссылкой.

| URL                                   | Что                                      |
| ------------------------------------- | ---------------------------------------- |
| `/<локаль>`                           | главная-витрина: описание, пакеты, старт |
| `/<локаль>/docs`                      | обзор документации: пакеты и кирпичи     |
| `/<локаль>/docs/<пакет>`              | README пакета, обзор без вкладок         |
| `/<локаль>/docs/<пакет>/<кирпич>`     | страница кирпича, вкладка «Пример»       |
| `/<локаль>/docs/<пакет>/<кирпич>/api` | та же страница, вкладка «API»            |

Отдельной страницы «Все примеры» нет: примеры открываются из `/docs`.
Статусов готовности (`ready`/`wip`/`planned`) тоже нет — все кирпичи готовы.

Раскладка подчинена правилу: то, что используется одним компонентом, лежит
в его папке; то, что нужно нескольким местам, поднимается на их общий уровень.
Поэтому у компонентов есть свои `pages/` (открываются по роуту) и `components/`
(используются через селектор), а общие слои лежат в `app/`.

```text
apps/demo/src/
├── styles.scss                              ← только глобальное: сброс, чипы,
│                                              каркас /docs, типографика README
└── app/
    ├── app.ts|html|scss|routes.ts|config.ts ← корневая оболочка
    ├── components/                          ← используются через селектор
    │   ├── code-snippet/                    ← блок «Код примера»
    │   └── demo-shell/                      ← тело страницы примера
    ├── demos/<пакет>/<кирпич>/
    │   ├── pages/<кирпич>-demo.ts|html|scss ← страница примера
    │   └── constants|interfaces|types|utils ← только для этого кирпича
    ├── docs/
    │   ├── pages/{docs-page,docs-index-page}/   ← страницы /docs
    │   ├── components/docs-{nav,layout,tabs}/   ← сайдбар, каркас и вкладки
    │   ├── resolvers/                        ← загрузка индекса и страниц
    │   ├── services/                         ← загрузка docs-content
    │   ├── generated/                        ← сгенерированный docs-content (не править)
    │   └── interfaces|utils
    ├── home/
    │   ├── pages/home.ts|html|scss          ← главная-витрина
    │   └── constants|interfaces
    ├── i18n/                                ← constants|guards|interfaces|services|types|utils
    ├── services/                            ← SEO-метаданные и JSON-LD
    ├── tokens/                              ← injection token docs-content
    └── interfaces|types|constants|utils     ← общее для нескольких мест
```

- `apps/demo/src/app/demos/controls/play-button/` — страница и вспомогательный
  компонент `components/player-layout-demo/` (селектор внутри страницы).
- `apps/demo/src/app/components/demo-shell` — общий каркас тела примера: заголовок,
  пакет, селектор, список «Когда использовать» (`useCases`) и слот «демо».
- `apps/demo/src/app/components/code-snippet` — раскрывающийся блок «Код примера»,
  общий для всех демо-страниц.
- `apps/demo/src/app/docs/components/docs-layout` — каркас `/docs` (сайдбар + статья),
  `docs-tabs` — вкладки «Пример»/«API», `docs-nav` — сайдбар.
- Реестр сайта разложен по слоям: `app/constants/demo-groups.constants.ts`,
  `app/types/demo-*.type.ts`, `app/interfaces/demo-*.interface.ts`. `path` — адрес
  кирпича (`docs/<пакет>/<кирпич>`); у пакета `docsPath` — адрес его README.
  API-адрес кирпича в реестре не хранится: вкладки строят его как `<path>/api`.
- Стили: в `styles.scss` только общее; стили одного компонента — в его `.scss`.
  Типографика README остаётся глобальной: разметка приходит через `innerHTML`
  и не покрывается scoped-стилями.
- Версия документации — `app/constants/docs-versions.constants.ts`; в шапке рядом
  с языком стоит её переключатель. Пока пакеты не опубликованы, версия одна.

Маршруты документации грузятся лениво. У готовых страниц под каждым примером есть
блок «Код примера» с HTML/TS/SCSS, чтобы пользователь видел не только результат,
но и рецепт.

### Структура пакета (пример core)

Внутри `projects/<пакет>/src/lib` — **слои по назначению**, у каждого слоя свой
`index.ts`-баррел. Имя файла: `<сущность>.<назначение>.ts` — `video.service.ts`,
`video.directive.ts`, `video-state.type.ts`, `video-error.interface.ts`,
`format-time.util.ts`, `ngx-video-i18n-en.constants.ts`. Компоненты лежат в своих
папках: `<имя>/<имя>.component.ts`.

```
projects/core/src/
├── index.ts                      ← публичный API пакета: export * from './lib'
└── lib/
    ├── index.ts                  ← реэкспорт всех слоёв
    ├── directives/
    │   ├── index.ts
    │   └── video.directive.ts
    ├── i18n/
    │   ├── index.ts
    │   ├── ngx-video-i18n.token.ts
    │   ├── provide-ngx-video-i18n.ts
    │   ├── constants/
    │   ├── interfaces/
    │   └── utils/
    ├── interfaces/
    │   ├── index.ts
    │   ├── quality.interface.ts
    │   └── video-error.interface.ts
    ├── services/
    │   ├── index.ts
    │   └── video.service.ts
    ├── types/
    │   ├── index.ts
    │   ├── video-error-code.type.ts
    │   └── video-state.type.ts
    └── utils/
        ├── index.ts
        └── format-time.util.ts
```

Слой `i18n/` — общий для всех пакетов: словарь `NgxVideoI18n`, английский и русский
словари, токен `NGX_VIDEO_I18N` и провайдер `provideNgxVideoI18n`. Провайдер умеет
накладывать частичные переопределения `NgxVideoI18nOverrides`; `mergeVideoI18n`
собирает полный словарь вручную. У слоя есть README и демо-страница
`/docs/core/i18n`: в примере словарь переключается локально и показывает смену строк
компонента и таблицы. `VideoError` и `CaptureError` текста не содержат — только
`code` и `cause`; интерфейс подставляет текст из словаря.

### Структура пакета controls

Внутри слоя `components/` каждый кирпич живёт в собственной папке со своим
`index.ts`: слой реэкспортирует папки, а не файлы напрямую.

```
projects/controls/src/
├── index.ts                      ← публичный API пакета: export * from './lib'
└── lib/
    ├── index.ts                  ← реэкспорт слоя components
    └── components/
        ├── index.ts              ← export * from './play-button' и т.д.
        ├── buffering-indicator/
        │   ├── index.ts
        │   ├── buffering-indicator.component.ts
        │   ├── buffering-indicator.component.html
        │   └── buffering-indicator.component.scss
        ├── fullscreen-button/
        │   ├── index.ts
        │   ├── interfaces/
        │   │   ├── index.ts
        │   │   └── full-screen-button-icon.interface.ts
        │   ├── fullscreen-button.component.ts
        │   ├── fullscreen-button.component.html
        │   └── fullscreen-button.component.scss
        ├── play-button/
        │   ├── index.ts
        │   ├── interfaces/
        │   │   ├── index.ts
        │   │   └── play-button-icon.interface.ts
        │   ├── play-button.component.ts
        │   ├── play-button.component.html
        │   └── play-button.component.scss
        ├── time-display/
        │   ├── index.ts
        │   ├── time-display.component.ts
        │   ├── time-display.component.html
        │   └── time-display.component.scss
        └── volume-slider/
            ├── index.ts
            ├── utils/
            │   ├── index.ts
            │   └── clamp.util.ts
            ├── volume-slider.component.ts
            ├── volume-slider.component.html
            └── volume-slider.component.scss
```

Пакеты `timeline` и `extras` устроены так же: `components/timeline`,
`components/timeline-preview`, `components/chapter-markers`; в `extras` —
`components/click-to-play-overlay`. У каждого кирпича свой `index.ts`,
папка `interfaces/` при необходимости и README.

**Правило:** новый кирпич раскладывается по слоям, а не отдельной папкой в корне
`lib`: компоненты — в `components/`, директивы — в `directives/`, сервисы — в
`services/`, типы — в `types/`.

Интерфейсы, константы и чистые функции кладём на **ближайшем общем уровне
использования**:

- нужны одному кирпичу → в его папке: `components/<кирпич>/interfaces/`,
  `components/<кирпич>/constants/`, `components/<кирпич>/utils/`;
- нужны нескольким соседним кирпичам → на уровне их общего родителя:
  `components/interfaces/`, `components/constants/`, `components/utils/`
  (а не в `lib/interfaces`);
- нужны разным слоям пакета (компоненту и сервису/директиве) → на уровне пакета:
  `lib/interfaces/`, `lib/constants/`, `lib/utils/`;
- внутренние помощники сервиса → рядом с сервисом: `services/utils/`. Они не
  попадают в публичный баррел пакета.

Например, для `components/component-1` и `components/component-2`: `Interface1`
лежит в `components/component-1/interfaces/`, `Interface2` — в
`components/component-2/interfaces/`, а `Interface3`, нужный обоим, — в
`components/interfaces/`.

У каждого уровня свой `index.ts`-баррел. Если появляется общий слой
`components/interfaces/`, `components/constants/` или `components/utils/`,
`components/index.ts` реэкспортирует и его. Внутри `components/` у каждого компонента своя папка с
локальным `index.ts`-баррелом и файлами `<имя>.component.ts|html|scss`.
Каждый слой имеет непустой `index.ts`-баррел; `lib/index.ts` реэкспортирует слои,
`src/index.ts` — `lib`.

### Документация кирпичей

Каждый кирпич должен иметь свой `README.md` (исключение — `VideoDirective`:
отдельного README нет, он описан в README `VideoService` и пакета `core`): у
компонентов — в его папке рядом с исходником, у сервисов — в подпапке
`services/<имя>/README.md` (имя подпапки задаёт id кирпича в документации). В
README — назначение, API/Inputs/Outputs, CSS-переменные и пример использования,
если они есть. README пакета — точка
входа: краткое описание, таблица кирпичей и ссылки на их README. На npm
отображается только README пакета, поэтому ссылки на README кирпичей остаются
относительными в репозитории и переписываются в абсолютные адреса сайта
генератором (`tools/docs/`) при сборке сайта и `docs:pack` — для npm.

---

## 5.1. Ответственность кирпичей (все пакеты)

Здесь описаны границы ответственности каждого элемента. Ассистент должен строго следовать этим правилам и не добавлять логику, которая выходит за рамки описания.

### 1. VideoService

**Что умеет:** Единственный источник правды о состоянии медиа-элемента. Оборачивает HTMLVideoElement, слушает его нативные события (timeupdate, play, pause и т.д.) и предоставляет реактивное состояние.
**За что отвечает:** Хранение состояния (сигналы + Observable), методы управления (play, pause, seek, setVolume), нормализация ошибок браузера в понятный интерфейс.

### 2. VideoDirective

**Что умеет:** Связывает HTML-элемент <video> с VideoService.
**За что отвечает:** Перехват ссылки на DOM-элемент, вызов connect() при инициализации и disconnect() при уничтожении. Предоставляет доступ к методам сервиса через exportAs.

### 3. Утилиты (formatTime в core, clamp в utils кирпича VolumeSlider)

**Что умеет:** Чистые функции для форматирования и нормализации данных.
**За что отвечает:** `formatTime` переводит секунды в `мм:сс` или `ч:мм:сс`; `clamp` ограничивает число диапазоном.

### 4. PlayButtonComponent

**Что умеет:** Визуальная кнопка Play/Pause.
**За что отвечает:** Отображение иконки в зависимости от переданного состояния, обработка клика и генерация события toggle. Кастомизация через CSS-переменные и ng-template.

### 5. VolumeSliderComponent

**Что умеет:** Ползунок громкости.
**За что отвечает:** Отображение текущего уровня, обработка drag-and-drop и кликов, генерация события изменения громкости.

### 6. TimeDisplayComponent

**Что умеет:** Текстовый вывод текущего времени и длительности.
**За что отвечает:** Принимает два числа (текущее время и общее), форматирует их через утилиту formatTime и выводит в шаблон.

### 7. FullscreenButtonComponent

**Что умеет:** Кнопка перехода в полноэкранный режим.
**За что отвечает:** Генерация события для запроса фуллскрина, смена иконки (вход/выход).

### 8. BufferingIndicatorComponent

**Что умеет:** Визуальный индикатор загрузки (спиннер).
**За что отвечает:** Показывается, если переданное состояние равно `'buffering'`, с опциональной задержкой появления (`delay`). Анимация настраивается CSS-переменными `--ngx-buffering-*`; `indicatorTemplate` заменяет визуальный спиннер и позволяет подключить собственные `@keyframes` в стилях потребителя (обёртка с `role="status"` и скрытым текстом остаётся за компонентом).

### 9. TimelineComponent

**Что умеет:** Базовая полоса перемотки (прогресс-бар).
**За что отвечает:** Отрисовка буфера и текущей позиции, клик, drag и клавиатура. `seek` эмитится один раз на отпускании, во время drag двигается локальный `dragTime`. `scrubStart`/`scrubEnd` — границы жеста. `previewTemplate` позиционируется над полосой и получает `{ time }`.

### 10. TimelinePreviewComponent

**Что умеет:** Всплывающее превью кадра при наведении на таймлайн.
**За что отвечает:** Скрытое `<video>` + canvas: seek в переданное время, отрисовка кадра, fallback со временем. Ленивое создание, throttle/coalesce, освобождение ресурсов. `enabled = false` полностью отключает превью.

### 11. ChapterMarkersComponent

**Что умеет:** Визуальные метки глав на таймлайне.
**За что отвечает:** Принимает `ChapterInterface[]` (время + название), рисует кнопки-маркеры поверх полосы, подсвечивает активную главу, обрабатывает клики и эмитит `chapterSelect` с полным объектом главы.

### 12. ClickToPlayOverlayComponent

**Что умеет:** Прозрачный слой поверх видео с большой кнопкой Play.
**За что отвечает:** Показывается при состоянии 'idle' или 'paused' (особенно важно для обхода ограничений автоплея на мобильных устройствах). Генерирует событие клика.

### 13. ErrorDisplayComponent

**Что умеет:** Отображение ошибок плеера.
**За что отвечает:** Принимает `VideoError`, показывает текст ошибки из словаря `NGX_VIDEO_I18N` по `code` и кнопку с подписью из словаря; клик эмитит `retry`.

### 14. SpeedControlComponent

**Что умеет:** Выбор скорости воспроизведения.
**За что отвечает:** Отображение выпадающего списка (0.5x, 1x, 1.5x, 2x), отправка события изменения скорости.

### 15. KeyboardShortcutsDirective

**Что умеет:** Обработка горячих клавиш (Space, стрелки, F, M).
**За что отвечает:** Слушает keydown на хост-элементе и эмитит `togglePlay`, `seekBy`, `volumeChange`, `toggleMute`, `toggleFullscreen`. Для распознанных клавиш вызывает `preventDefault()`; игнорирует выключенное состояние, Ctrl/Meta/Alt, уже отменённые события, интерактивные цели и повтор для переключающих команд. Пока директива включена, выставляет на хост `aria-keyshortcuts`.

### 16. GestureDirective

**Что умеет:** Обработка свайпов на мобильных устройствах и указателях.
**За что отвечает:** Слушает Pointer Events (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `lostpointercapture`) на хост-элементе, ждёт превышения `threshold`, фиксирует ось и использует pointer capture. Горизонтальный свайп эмитит `seek`, вертикальный — `volumeChange` (старт в правой половине) или `brightnessChange` (старт в левой). Один жест — один Output на `pointerup`; смещение ограничивается шагом и округляется до сотых.

### 17. SubtitleRendererComponent

**Что умеет:** Рендеринг субтитров WebVTT поверх видео из уже полученной строки.
**За что отвечает:** Принимает `vtt` (содержимое, не URL), `currentTime`, `enabled` и `customClass`. Парсит дорожку чистыми функциями в `utils/` только при изменении `vtt`, выбирает активные cues по `start <= currentTime < end` и рисует их plain text поверх видео в порядке файла. Поддерживает несколько одновременных cues, CSS-переменные `--ngx-subtitle-*` и `customClass` на хосте; при `enabled = false` убирает cues из DOM, а `pointer-events: none` не даёт слою перехватывать клики и жесты.

### 18. HlsSourceDirective / DashSourceDirective

**Что умеет:** Подключение потокового видео (HLS/DASH).
**За что отвечает:** `HlsSourceDirective` (`[ngxHlsSource]`) доставляет HLS-манифест в `<video>`. В браузере с MSE он динамически импортирует `hls.js`, создаёт экземпляр, привязывает его к элементу и загружает манифест; без MSE (iOS Safari) `hls.js` не загружается, а URL выставляется в `video.src` (native HLS); если MSE есть, но `Hls.isSupported()` вернул `false`, используется native HLS, а при его недоступности эмитится `source-not-supported`. После `MANIFEST_PARSED` директива отдаёт `levelsChange` (уровни как `QualityInterface`, без «auto»), применяет Input `level` (`id` уровня, `null` — auto) и запускает `video.play()` при `autoplay`; на `LEVEL_SWITCHED` эмитит `levelChange` (`null` — автоматический выбор). Фатальные ошибки hls.js, неподдерживаемый браузер и заблокированный autoplay нормализуются в `VideoError` с кодами `network`, `decode`, `source-not-supported`, `playback-blocked`, `unknown`; нефатальные ошибки и автоматический recover отсутствуют. Смена URL и `enabled = false` полностью пересоздают или очищают источник (`hls.destroy()`, снятие слушателей, `removeAttribute('src')` и `video.load()`); от гонок защищает токен поколения, очистка выполняется в `DestroyRef`. Динамический импорт библиотеки идёт только в браузере через `isPlatformBrowser`, поэтому SSR не трогает DOM и не тянет `hls.js`.
**DashSourceDirective** (`[ngxDashSource]`) доставляет DASH-манифест в `<video>` через `dashjs`: библиотека динамически импортируется только в браузере, native fallback отсутствует — DASH играется исключительно через MSE. После `STREAM_INITIALIZED` директива мапит `getRepresentationsByType('video')` в `QualityInterface` (без «auto»), эмитит `levelsChange`, применяет Input `level` (`id` уровня, `null` — ABR auto) через `setRepresentationForTypeByIndex` с предварительным выключением `streaming.abr.autoSwitchBitrate.video`, а при `autoplay` вызывает `video.play()`. На `QUALITY_CHANGE_RENDERED` эмитится `levelChange`: в ручном режиме — фактически отрисованный уровень, в auto-режиме — `null` по внутреннему флагу, а не по индексу. Терминальные ошибки dash.js нормализуются в `VideoError` (`network`, `decode`, `source-not-supported`, `unknown`), ошибка парсинга субтитров игнорируется, `PLAYBACK_NOT_ALLOWED` и отказ `video.play()` дают `playback-blocked` без дублей; автоматического recover нет. Без `MediaSource` или при `dashjs.supportsMediaSource() === false` эмитится `source-not-supported`. Смена URL и `enabled = false` пересоздают или очищают источник (`player.reset()`, `player.destroy()`, `removeAttribute('src')` и `video.load()`), уровни сбрасываются, гонки отсекает токен поколения, очистка выполняется в `DestroyRef`.

### 19. QualitySwitcherComponent

**Что умеет:** Presentational-выпадающий список качества видео на нативном `<select>`.
**За что отвечает:** Принимает `levels` (`readonly QualityInterface[]` без «auto», порядок сохраняется) и `level` (`id` уровня, `null` — автоматический выбор); показывает первым пункт автоматического выбора (подпись из словаря) со значением `''`, затем уровни в том же порядке. `selected` вычисляется из `level`: если `id` есть среди `levels`, выбран он, иначе автоматический выбор; Inputs не изменяются. Неизвестный `id` показывает автоматический выбор и ничего не эмитит до действия пользователя; пустой `levels` оставляет выпадающий список в DOM с одним пунктом автоматического выбора. На нативное `change` эмитится `levelChange: string | null` (`''` → `null`, иначе `id`) только по действию пользователя — изменение Inputs не приводит к эмиту Outputs. Настраивается CSS-переменными `--ngx-quality-*` с дефолтами в `:host` и `customClass` на хост через `classList` + `effect()`, не затирая классы, заданные вручную; `ariaLabel` уходит в `aria-label` выпадающего списка, по умолчанию из словаря. Есть `:focus-visible` и отключение перехода при `prefers-reduced-motion: reduce`. Standalone, signals, `input()`/`output()`, OnPush, SSR без `window`, `document` и медиа-API.

### 20. CaptureService

**Что умеет:** Захват кадра, запись фрагмента и GIF из уже играющего `<video>`.
**За что отвечает:** `CaptureService` (`@Injectable({ providedIn: 'root' })`, без селектора и UI) принимает готовый `HTMLVideoElement` и работает через Canvas и `MediaRecorder`. `captureFrame()` проверяет `videoWidth`/`videoHeight` (иначе `no-video`), рисует текущий кадр в Canvas с сохранением пропорций и без увеличения (`maxWidth`/`maxHeight` — максимум, а не цель), отдаёт `Blob` через `toBlob`; `null` или `SecurityError` — `canvas-failed` с `cause`. `recordClip()` синхронно проверяет `MediaRecorder` и `video.captureStream()` (нет API — `unsupported`), сразу начинает запись и возвращает `ClipRecording`: сигнал `state` (`recording`/`stopped`/`cancelled`/`error`), идемпотентный `stop()` и `cancel()`; MIME выбирается из `video/webm;codecs=vp9,opus`, `video/webm;codecs=vp8,opus`, `video/webm`, `video/mp4` через `MediaRecorder.isTypeSupported`, явно переданный неподдержанный MIME — `recording-failed`; пустые данные — `recording-failed`, `cancel()` выбрасывает чанки, останавливает треки `MediaStream` и отклоняет ожидающий `stop()` с кодом `aborted`. `captureGif()` снимает кадры с заданным `fps` в течение `duration`, масштабирует до `width` с сохранением пропорций и кодирует настоящий GIF89a собственным энкодером без зависимостей: глобальная палитра 256 цветов 3-3-2, ближайший цвет, LZW с минимальным размером кода 8, Graphic Control Extension с задержкой `max(2, round(100 / fps))` сотых секунды и Netscape loop extension; ошибка кодирования — `gif-failed`. Числовые опции проверяются: действуют значения по умолчанию и ограничения диапазона. Ошибки — обычный объект `CaptureError` (`code`/`cause`), тексты сообщений — из словаря `NGX_VIDEO_I18N`. SSR: `isPlatformBrowser`/`PLATFORM_ID`, на сервере — `unsupported`, без `window`, `document` и `MediaRecorder` на верхнем уровне модуля. Константы лежат в `constants/`, нормализация опций и GIF-энкодер — в `utils/`, внутренние типы — в `interfaces/`; в публичный API входят только сервис, публичные типы методов и ошибок.

### 21. ScreenshotButtonComponent

**Что умеет:** Кнопка скриншота для уже играющего `<video>`: делегирует захват кадра `CaptureService`, отдаёт готовый `Blob` и скачивает файл.
**За что отвечает:** `ScreenshotButtonComponent` (`ngx-screenshot-button`, standalone, OnPush, signals) по клику вызывает `CaptureService.captureFrame(video, { type, quality, maxWidth, maxHeight })` и получает готовый `Blob` — сам кадр не снимает, Canvas и `MediaRecorder` не трогает. Пока кадр снимается, внутренний сигнал `capturing` блокирует кнопку и выставляет `aria-busy="true"`, повторные клики игнорируются. При успехе эмитится `capture(blob)`, затем при `download = true` файл скачивается временной ссылкой `<a download>` через `URL.createObjectURL`, а object URL освобождается после клика; имя собирает `buildFileName(fileName, type)` — trim, fallback `screenshot`, срезание существующего расширения и `.png`/`.jpg`/`.webp` по MIME. Ошибка эмитится в `captureError` как `CaptureError` из сервиса, чужое исключение оборачивается в `canvas-failed` с `cause`, кнопка снова активна, исключение не пробрасывается. `disabled` учитывает Input, отсутствие видео и захват; `aria-label` меняется на время захвата и переопределяется `ariaLabel`. Настройка — CSS-переменные `--ngx-screenshot-*` с дефолтами в `:host`, `customClass` на хост через `classList` + `effect()` и `iconTemplate` с контекстом `{ capturing }`. SSR: `document` используется только в обработчике клика, на верхнем уровне модуля нет `window`, `document` и `MediaRecorder`.

### 22. ClipRecorderComponent

**Что умеет:** UI записи клипа для уже играющего `<video>`: кнопки старта и остановки с подписями из словаря, таймер, индикатор процесса и лимит `maxDuration`.
**За что отвечает:** `ClipRecorderComponent` (`ngx-clip-recorder`, standalone, OnPush, signals) по клику вызывает `CaptureService.recordClip(video, { mimeType: mimeType() ?? undefined, videoBitsPerSecond, audioBitsPerSecond, timeslice })`, получает `ClipRecording` и владеет им: запись выполняет сервис, а компонент управляет только UI-состоянием. После успешного старта включаются внутренний сигнал `recording`, таймер с нуля (обновление каждые 250 мс) и Output `recordStart`. Пока идёт запись, старт заблокирован, повторные клики игнорируются; кнопка остановки доступна, пока запись активна, даже если Input `disabled` включён. Стоп вызывает `ClipRecording.stop()`, переводит UI в `stopping`, по завершении очищает интервал, фиксирует таймер на фактической длительности и один раз эмитит `recordStop(blob)`; повторный клик во время остановки игнорируется. По достижении `maxDuration` компонент сам вызывает ту же остановку; лимит фиксируется на момент старта (`0` — без ограничения, некорректное значение — 30, отрицательное — 0, больше 3600 — 3600). Ошибка `recordClip()`, `stop()` или переход `ClipRecording.state()` в `error` дают `recordError` с `CaptureError`, останавливают таймер и снова делают кнопки доступными; чужое исключение оборачивается в `recording-failed` с `cause` и наружу не пробрасывается. На `DestroyRef` очищается интервал, активная запись отменяется через `cancel()`, после уничтожения Outputs не эмитятся. Настройка — CSS-переменные `--ngx-recorder-*` с дефолтами в `:host`, `customClass` на хост через `classList` + `effect()` и `indicatorTemplate` с контекстом `{ recording, stopping }`; стандартный индикатор — пульсирующая декоративная точка (`aria-hidden`), при `prefers-reduced-motion: reduce` анимация отключается. `aria-label` группы и подписи кнопок берутся из словаря `NGX_VIDEO_I18N` (`capture.clipRecorder`), таймер — `role="timer"` с `aria-live="off"`. SSR: на верхнем уровне модуля нет `window`, `document` и `MediaRecorder`, `setInterval` создаётся только в обработчике клика, поэтому создание компонента на сервере не падает.

## Публичный API core

Полное описание — в [projects/core/README.md](../projects/core/README.md).

## Приложение. Референсы и авторство

### Аналоги

**Плохие примеры (чему не подражать):**

- **Video.js** — тяжёлый монолит, jQuery-наследие, сложная кастомизация.
- **Shaka Player** — мощный, но кривая типизация для Angular, React-центричный.

**Хорошие примеры (вдохновение):**

- **Vidstack** — headless-подход в вебе, чистая архитектура.
- **Radix UI** (React) — эталон «кирпичной» философии, доступность из коробки.
- **Angular CDK** — пример headless-примитивов в Angular, API-дизайн.
- **Spartan UI** — Angular-порт идей Radix, минималистичный подход.

**Что вдохновляет в их API:**

- Каждый компонент работает сам по себе, но легко комбинируется.
- Стилизация — через CSS-переменные + слоты (`ng-template`).
- Доступность (a11y) — не опция, а часть API.
- Ноль зависимостей от других UI-библиотек.

### Полезные ссылки

- Angular: [Standalone Components](https://angular.dev/guide/components),
  [Signals](https://angular.dev/guide/signals),
  [Signal inputs](https://angular.dev/guide/signals/inputs),
  [toSignal / toObservable](https://angular.dev/api/core/rxjs-interop)
- RxJS: [Operators](https://rxjs.dev/guide/operators),
  [takeUntilDestroyed](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed)
- Media API: [HTMLMediaElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement),
  [Media Source Extensions](https://developer.mozilla.org/en-US/docs/Web/API/Media_Source_Extensions_API),
  [WebCodecs](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API),
  [WebVTT](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API)
- Инструменты: [Nx](https://nx.dev),
  [ng-packagr](https://github.com/ng-packagr/ng-packagr),
  [semver.org](https://semver.org/lang/ru/)

### Авторство и лицензия

**Автор:** Eric Abramyan (`erridyum`)
**GitHub:** https://github.com/erridyum
**npm scope:** `@erridyum`
**Лицензия:** MIT

Все пакеты экосистемы публикуются под MIT. Файл `LICENSE` в корне репозитория
распространяется на все пакеты.
