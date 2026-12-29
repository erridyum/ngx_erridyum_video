import type { Locale } from '../../i18n/types/locale.type';
import type { LandingContent } from '../interfaces/landing-content.interface';

/** Тексты витрины на двух локалях; проверяются типом `LandingContent`. */
export const LANDING_CONTENT = {
  ru: {
    heroEyebrow: 'Angular 22 · headless-core · Signals & RxJS',
    heroTitle: [
      { parts: [{ text: 'Свой интерфейс, свои стили.' }] },
      {
        parts: [
          { text: 'Остальное сделает ' },
          { text: 'ngx-erridyum-video.', brand: true },
        ],
      },
    ],
    heroSubtitle: [
      'ngx-erridyum-video — headless-библиотеки для Angular.',
      'Core отвечает за состояние video, остальные пакеты добавляют контролы, таймлайн, источники и захват.',
      'Разметку и стили выбираете вы.',
    ],
    ctaDocs: 'Открыть документацию',
    facts: [
      'Angular 22+',
      'Standalone',
      'Signals + RxJS',
      'SSR-safe',
      'CSS-переменные',
    ],
    featuresTitle: 'Как это устроено',
    featuresSubtitle:
      'Один пакет — одна задача. Можно взять только core и написать свой UI или собрать готовый плеер из controls и timeline.',
    features: [
      {
        tag: 'headless',
        title: 'core управляет видео, интерфейс — ваш',
        description:
          'core подключается к вашему <video>: следит за временем, звуком, буфером и ошибками, умеет ставить на паузу, перематывать и менять громкость. В Angular он отдаёт состояние через сигналы или Observable, а своих кнопок и стилей не имеет — интерфейс ваш.',
      },
      {
        tag: 'composable',
        title: 'Компоненты можно брать по одному',
        description:
          'Кнопка Play/Pause, громкость, таймлайн, оверлеи и субтитры — отдельные компоненты. Они не управляют медиа и не знают о VideoService: вы передаёте им состояние и обрабатываете действия. Поэтому можно взять только нужное и расставить в любом порядке.',
      },
      {
        tag: 'styling',
        title: 'Ваш дизайн, а не наш',
        description:
          'Цвета, размеры и другие стили вынесены в CSS-переменные, их можно переопределить под свой проект. На корневой элемент можно добавить свой класс, а у части компонентов внутреннюю разметку можно заменить своим шаблоном. Компоненты не навязывают свой вид.',
      },
      {
        tag: 'a11y',
        title: 'Доступность уже внутри',
        description:
          'Компоненты работают с клавиатуры, у них есть подписи для скринридеров, видимый фокус и поддержка настройки «уменьшить движение». ARIA-атрибуты уже на месте.',
      },
      {
        tag: 'sources',
        title: 'Потоки HLS и DASH',
        description:
          'Директивы для HLS и DASH подключают hls.js и dash.js, сообщают доступные уровни качества и приводят ошибки к общему виду. А выбрать качество можно готовым компонентом.',
      },
      {
        tag: 'capture',
        title: 'Кадры, клипы и GIF',
        description:
          'Пакет capture умеет снять кадр, записать клип и собрать GIF. Всё работает на Canvas и MediaRecorder, без сторонних библиотек; готовые кнопки для скриншота и записи уже есть.',
      },
    ],
    packagesTitle: 'Пакеты',
    packagesSubtitle:
      'Шесть пакетов с понятным публичным API. Начните с core, остальное подключайте по мере необходимости.',
    packageDescriptions: {
      core: 'Фундамент: VideoService, VideoDirective, типы состояния, ошибки и formatTime.',
      controls:
        'Готовые контролы: Play/Pause, громкость, время, fullscreen и индикатор буферизации.',
      timeline:
        'Таймлайн с перемоткой, превью кадра под курсором и метками глав.',
      extras:
        'Оверлей первого запуска, ошибки, скорость, клавиатура, жесты и WebVTT-субтитры.',
      sources: 'HLS через hls.js, DASH через dash.js и переключатель качества.',
      capture:
        'Скриншот, запись клипа и GIF: сервис CaptureService и готовые кнопки без лишних зависимостей.',
    },
    docsLink: 'Документация',
    quickStartTitle: 'Быстрый старт',
    quickStartSubtitle:
      'Минимум: установить core и controls, подключить директиву и одну кнопку.',
    installLabel: 'Установка',

    usageLabel: 'Минимальный плеер',
  },
  en: {
    heroEyebrow: 'Angular 22 · headless core · signals + RxJS',
    heroTitle: [
      { parts: [{ text: 'Your UI, your styles.' }] },
      {
        parts: [
          { text: 'ngx-erridyum-video', brand: true },
          { text: ' handles the rest.' },
        ],
      },
    ],
    heroSubtitle: [
      'ngx-erridyum-video is a set of headless Angular libraries.',
      'core owns the video state; the other packages add controls, a timeline, streaming sources, and capture.',
      'You keep the markup and the styles.',
    ],
    ctaDocs: 'Read the docs',
    facts: [
      'Angular 22+',
      'Standalone',
      'Signals + RxJS',
      'SSR-safe',
      'CSS variables',
    ],
    featuresTitle: 'How it works',
    featuresSubtitle:
      'One package, one job. Take only core and write your own UI, or assemble a complete player from controls and timeline.',
    features: [
      {
        tag: 'headless',
        title: 'core handles the video, the UI is yours',
        description:
          'core attaches to your <video> and keeps track of time, volume, buffering, and errors. It can also pause, seek, and change the volume. In Angular it exposes the state through signals or Observables, and it brings no buttons or styles of its own — the UI is yours.',
      },
      {
        tag: 'composable',
        title: 'Take only the components you need',
        description:
          'Play/pause, volume, timeline, overlays, and subtitles are separate components. They do not control media and know nothing about VideoService: you pass in the state and handle their events. Take only what you need and arrange it however you like.',
      },
      {
        tag: 'styling',
        title: 'Your design, not ours',
        description:
          'Colors, sizes, and other styles are exposed as CSS variables you can override for your project. Add your own class to the host element; some components also let you replace the inner markup with your own template. The components do not force their look on you.',
      },
      {
        tag: 'a11y',
        title: 'Accessibility is built in',
        description:
          'Components work with the keyboard, are labelled for screen readers, show a visible focus ring, and respect the reduced-motion setting. The ARIA attributes are already there.',
      },
      {
        tag: 'sources',
        title: 'HLS and DASH streams',
        description:
          'The HLS and DASH directives wire up hls.js and dash.js, report the available quality levels, and normalize errors into one shape. A ready-made component lets the user pick the quality.',
      },
      {
        tag: 'capture',
        title: 'Frames, clips, and GIF',
        description:
          'The capture package takes a still frame, records a clip, and builds a GIF. It runs on Canvas and MediaRecorder with no extra libraries, and ready-made screenshot and recording buttons are included.',
      },
    ],
    packagesTitle: 'Packages',
    packagesSubtitle:
      'Six packages with a clear public API at every level. Start with core and add the rest as you need them.',
    packageDescriptions: {
      core: 'The foundation: VideoService, VideoDirective, state and error types, and formatTime.',
      controls:
        'Ready-made controls: play/pause, volume, time, fullscreen, and a buffering indicator.',
      timeline:
        'A timeline with seeking, a frame preview under the cursor, and chapter markers.',
      extras:
        'First-play overlay, errors, playback speed, keyboard, gestures, and WebVTT subtitles.',
      sources:
        'HLS through hls.js, DASH through dash.js, and a quality switcher.',
      capture:
        'Screenshots, clip recording, and GIFs: CaptureService plus ready-made buttons, with no extra dependencies.',
    },
    docsLink: 'Documentation',
    quickStartTitle: 'Quick start',
    quickStartSubtitle:
      'The minimum: install core and controls, wire the directive, and add one button.',
    installLabel: 'Install',

    usageLabel: 'Minimal player',
  },
} as const satisfies Record<Locale, LandingContent>;
