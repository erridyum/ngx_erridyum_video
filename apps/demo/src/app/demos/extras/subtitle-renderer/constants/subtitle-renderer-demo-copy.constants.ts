import type { Locale } from '../../../../i18n/types/locale.type';

interface SubtitleRendererDemoExampleCopy {
  readonly title: string;
  readonly text: string;
}

interface SubtitleRendererDemoCodeCopy {
  readonly basic: string;
  readonly sync: string;
  readonly custom: string;
}

interface SubtitleRendererDemoTableCopy {
  readonly caption: string;
  readonly inputColumn: string;
  readonly demoValueColumn: string;
  readonly capabilityColumn: string;
  readonly vttValue: string;
  readonly vttCapability: string;
  readonly currentTimeCapability: string;
  readonly enabledActive: string;
  readonly enabledRemoved: string;
  readonly customClassCapability: string;
}

/** Тексты демо SubtitleRenderer; подписи с разметкой хранятся как HTML. */
export interface SubtitleRendererDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly subtitlesToggle: string;
  readonly largeTextToggle: string;
  readonly customStyleToggle: string;
  readonly on: string;
  readonly off: string;
  readonly secondsShort: string;
  readonly note: string;
  readonly table: SubtitleRendererDemoTableCopy;
  readonly examples: {
    readonly basic: SubtitleRendererDemoExampleCopy;
    readonly sync: SubtitleRendererDemoExampleCopy;
    readonly custom: SubtitleRendererDemoExampleCopy;
  };
  readonly code: SubtitleRendererDemoCodeCopy;
  readonly vtt: string;
}

export const SUBTITLE_RENDERER_DEMO_COPY: Readonly<
  Record<Locale, SubtitleRendererDemoCopy>
> = {
  ru: {
    useCases: ['Показать субтитры WebVTT.'],
    hint: 'Дорожка статическая: 6 реплик на первые 30 секунд, плюс блок <code>NOTE</code>; среди реплик — многострочная реплика, HTML-тег и сущность <code>&amp;amp;</code>. Переключатели управляют <code>enabled</code> и <code>customClass</code>: «Крупный текст» меняет размер, «Кастомный стиль» — шрифт, цвет, фон и скругление через <code>--ngx-subtitle-*</code>; классы можно включать вместе.',
    subtitlesToggle: 'Субтитры',
    largeTextToggle: 'Крупный текст',
    customStyleToggle: 'Кастомный стиль',
    on: 'вкл',
    off: 'выкл',
    secondsShort: 'с',
    note: 'Компонент не скачивает VTT и не управляет дорожками: в демо строка задана константой, а в реальном приложении её загрузит родитель. Парсинг зависит только от <code>vtt</code>; <code>currentTime</code> лишь выбирает активные реплики.',
    table: {
      caption: 'Что показывает компонент',
      inputColumn: 'Input',
      demoValueColumn: 'Значение в демо',
      capabilityColumn: 'Что умеет компонент',
      vttValue: '6 реплик на первые 30 секунд',
      vttCapability: 'Парсит строку только при её изменении',
      currentTimeCapability:
        'Берёт реплики из полуинтервала <code>[start, end)</code>',
      enabledActive: 'Активные реплики есть в DOM',
      enabledRemoved: 'Реплики удалены из DOM',
      customClassCapability: 'Классы на хосте: размер, шрифт, цвет, фон',
    },
    examples: {
      basic: {
        title: 'Базовая разметка',
        text: 'Контейнер плеера — <code>position: relative</code>, компонент лежит поверх видео и получает строку VTT и текущее время.',
      },
      sync: {
        title: 'Передача VTT и синхронизация',
        text: 'Скачивание и CORS — на стороне родителя. Компонент получает уже готовый текст, а <code>video.time()</code> обновляет активную реплику.',
      },
      custom: {
        title: 'customClass и CSS-переменные',
        text: 'Класс вешается на хост-элемент, поэтому переменные переопределяются обычными scoped-стилями — без <code>::ng-deep</code>. Кнопка «Кастомный стиль» в демо включает класс <code>demo-subtitle--custom</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-subtitle-renderer
    [vtt]="vtt()"
    [currentTime]="video.time()"
    [enabled]="subtitlesEnabled()"
    [customClass]="subtitleClass()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  overflow: hidden;
}`,

      sync: `// player.component.ts
readonly video = inject(VideoService);
readonly vtt = signal('');

protected async loadVtt(): Promise<void> {
  const response = await fetch('/subtitles/sintel.vtt');
  this.vtt.set(await response.text());
}

<!-- player.component.html -->
<ngx-subtitle-renderer
  [vtt]="vtt()"
  [currentTime]="video.time()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-subtitle-renderer
  customClass="my-subtitles"
  [vtt]="vtt()"
  [currentTime]="video.time()"
/>

/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-subtitles {
  --ngx-subtitle-font-size: 1.5rem;
  --ngx-subtitle-font-family: Georgia, 'Times New Roman', serif;
  --ngx-subtitle-color: #fef3c7;
  --ngx-subtitle-bg: rgba(120, 53, 15, 0.85);
  --ngx-subtitle-border-radius: 0.5rem;
}`,
    },
    vtt: `WEBVTT

NOTE Этот блок парсер пропускает: NOTE, STYLE и REGION не становятся репликами.

intro
00:00.500 --> 00:03.500
Sintel — короткометражный фильм Blender Foundation.

00:03.800 --> 00:07.500
Девушка ищет своего дракончика.
Вторая строка остаётся многострочной.

00:08.000 --> 00:13.000
Первая встреча с <i>драконом</i> &amp; начало пути.

00:13.500 --> 00:19.000
Небо, снег и долгая дорога.
Одна строка здесь — часть одной реплики.

00:19.500 --> 00:25.000
Субтитры рисуются поверх видео, не перехватывают клики
и не мешают управлению плеером.

00:26.000 --> 00:30.000 align:start position:10%
Шестая реплика: настройки после таймстемпа игнорируются, а этот текст проверяет перенос длинной строки по ширине контейнера.
`,
  },
  en: {
    useCases: ['Display WebVTT subtitles.'],
    hint: 'The track is static: 6 cues for the first 30 seconds, plus a <code>NOTE</code> block; the cues include a multiline one, an HTML tag, and the <code>&amp;amp;</code> entity. The toggles control <code>enabled</code> and <code>customClass</code>: "Large text" changes the size, "Custom style" changes the font, color, background, and corner radius via <code>--ngx-subtitle-*</code>; both classes can be enabled together.',
    subtitlesToggle: 'Subtitles',
    largeTextToggle: 'Large text',
    customStyleToggle: 'Custom style',
    on: 'on',
    off: 'off',
    secondsShort: 's',
    note: 'The component does not download VTT and does not manage tracks: in the demo the string is defined by a constant, while in a real application the parent loads it. Parsing depends only on <code>vtt</code>; <code>currentTime</code> merely selects active cues.',
    table: {
      caption: 'What the component shows',
      inputColumn: 'Input',
      demoValueColumn: 'Value in the demo',
      capabilityColumn: 'What the component can do',
      vttValue: '6 cues for the first 30 seconds',
      vttCapability: 'Parses the string only when it changes',
      currentTimeCapability:
        'Selects cues from the half-open interval <code>[start, end)</code>',
      enabledActive: 'Active cues are in the DOM',
      enabledRemoved: 'Cues are removed from the DOM',
      customClassCapability:
        'Classes on the host: size, font, color, background',
    },
    examples: {
      basic: {
        title: 'Basic markup',
        text: 'The player container is <code>position: relative</code>; the component sits over the video and receives the VTT string and the current time.',
      },
      sync: {
        title: 'Passing VTT and synchronization',
        text: "Downloading and CORS are the parent's responsibility. The component receives ready-made text, and <code>video.time()</code> updates the active cue.",
      },
      custom: {
        title: 'customClass and CSS variables',
        text: 'The class is applied to the host element, so the variables are overridden with regular scoped styles — no <code>::ng-deep</code>. The "Custom style" button in the demo enables the <code>demo-subtitle--custom</code> class.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-subtitle-renderer
    [vtt]="vtt()"
    [currentTime]="video.time()"
    [enabled]="subtitlesEnabled()"
    [customClass]="subtitleClass()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  overflow: hidden;
}`,

      sync: `// player.component.ts
readonly video = inject(VideoService);
readonly vtt = signal('');

protected async loadVtt(): Promise<void> {
  const response = await fetch('/subtitles/sintel.vtt');
  this.vtt.set(await response.text());
}

<!-- player.component.html -->
<ngx-subtitle-renderer
  [vtt]="vtt()"
  [currentTime]="video.time()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-subtitle-renderer
  customClass="my-subtitles"
  [vtt]="vtt()"
  [currentTime]="video.time()"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-subtitles {
  --ngx-subtitle-font-size: 1.5rem;
  --ngx-subtitle-font-family: Georgia, 'Times New Roman', serif;
  --ngx-subtitle-color: #fef3c7;
  --ngx-subtitle-bg: rgba(120, 53, 15, 0.85);
  --ngx-subtitle-border-radius: 0.5rem;
}`,
    },
    vtt: `WEBVTT

NOTE This block is skipped by the parser: NOTE, STYLE and REGION do not become cues.

intro
00:00.500 --> 00:03.500
Sintel is a short film by the Blender Foundation.

00:03.800 --> 00:07.500
A girl is searching for her little dragon.
The second line stays multiline.

00:08.000 --> 00:13.000
The first meeting with the <i>dragon</i> &amp; the start of the journey.

00:13.500 --> 00:19.000
Sky, snow, and a long road.
A single line here is part of the same cue.

00:19.500 --> 00:25.000
Subtitles are drawn over the video, do not intercept clicks,
and do not interfere with player controls.

00:26.000 --> 00:30.000 align:start position:10%
The sixth cue: settings after the timestamp are ignored, and this text tests wrapping a long line to the width of the container.
`,
  },
};
