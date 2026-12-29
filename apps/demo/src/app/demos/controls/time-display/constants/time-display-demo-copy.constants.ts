import type { Locale } from '../../../../i18n/types/locale.type';

/** Тексты демо TimeDisplay; подписи с разметкой хранятся как HTML. */
export interface TimeDisplayDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly titles: {
    readonly basic: string;
    readonly custom: string;
    readonly long: string;
  };
  readonly notes: {
    readonly basic: string;
    readonly custom: string;
    readonly long: string;
  };
  readonly playback: {
    readonly playing: string;
    readonly paused: string;
  };
  readonly code: {
    readonly basic: string;
    readonly custom: string;
    readonly long: string;
  };
}

export const TIME_DISPLAY_DEMO_COPY: Readonly<
  Record<Locale, TimeDisplayDemoCopy>
> = {
  ru: {
    useCases: ['Показать рядом с плеером текущее время и общую длительность.'],
    hint: 'Время обновляется сигналами <code>VideoService</code>: клик по видео запускает воспроизведение. Под каждым примером — блок «Код примера».',
    titles: {
      basic: 'Базовый: видео и время через VideoService',
      custom: 'Свои цвет и размер',
      long: 'Длинное видео: формат с часами',
    },
    notes: {
      basic:
        'Компонент только форматирует переданные числа. Подписку на <code>video.time()</code> и <code>video.duration()</code> держит шаблон родителя, поэтому компонент не знает о сервисе.',
      custom:
        'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>.',
      long: 'Значения больше часа <code>formatTime</code> выводит как <code>ч:мм:сс</code>: <code>1:02:05 / 2:02:05</code>. До часа формат остаётся <code>мм:сс</code>.',
    },
    playback: {
      playing: 'идёт воспроизведение',
      paused: 'клик по видео — play/pause',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>

<ngx-time-display
  [currentTime]="video.time()"
  [duration]="video.duration()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-time-display
  customClass="my-time"
  [currentTime]="video.time()"
  [duration]="video.duration()"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.my-time {
  --ngx-time-color: #34d399;
  --ngx-time-separator-color: rgba(52, 211, 153, 0.6);
  --ngx-time-font-size: 1rem;
  --ngx-time-gap: 0.4rem;
}`,

      long: `<!-- статичные значения: formatTime сам добавит часы -->
<ngx-time-display [currentTime]="3725" [duration]="7325" />

<!-- на экране: 1:02:05 / 2:02:05 -->`,
    },
  },
  en: {
    useCases: ['Show the current time and total duration next to the player.'],
    hint: 'Time is updated by <code>VideoService</code> signals: clicking the video starts playback. Each example has a "Code example" block.',
    titles: {
      basic: 'Basic: video and time via VideoService',
      custom: 'Custom color and size',
      long: 'Long video: hours format',
    },
    notes: {
      basic:
        'The component only formats the numbers it receives. The parent template owns the subscription to <code>video.time()</code> and <code>video.duration()</code>, so the component knows nothing about the service.',
      custom:
        'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>.',
      long: 'Values over an hour are formatted by <code>formatTime</code> as <code>h:mm:ss</code>: <code>1:02:05 / 2:02:05</code>. Below an hour, the format stays <code>mm:ss</code>.',
    },
    playback: {
      playing: 'playing',
      paused: 'click the video to play/pause',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>

<ngx-time-display
  [currentTime]="video.time()"
  [duration]="video.duration()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-time-display
  customClass="my-time"
  [currentTime]="video.time()"
  [duration]="video.duration()"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-time {
  --ngx-time-color: #34d399;
  --ngx-time-separator-color: rgba(52, 211, 153, 0.6);
  --ngx-time-font-size: 1rem;
  --ngx-time-gap: 0.4rem;
}`,

      long: `<!-- static values: formatTime adds the hours automatically -->
<ngx-time-display [currentTime]="3725" [duration]="7325" />

<!-- on screen: 1:02:05 / 2:02:05 -->`,
    },
  },
};
