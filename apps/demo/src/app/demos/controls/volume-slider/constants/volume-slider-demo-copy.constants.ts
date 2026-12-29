import type { Locale } from '../../../../i18n/types/locale.type';

/** Тексты демо VolumeSlider; подписи с разметкой хранятся как HTML. */
export interface VolumeSliderDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly titles: {
    readonly basic: string;
    readonly custom: string;
    readonly vertical: string;
  };
  readonly notes: {
    readonly basic: string;
    readonly custom: string;
    readonly vertical: string;
  };
  readonly mute: string;
  readonly unmute: string;
  readonly volumeAriaLabel: string;
  readonly code: {
    readonly basic: string;
    readonly custom: string;
    readonly vertical: string;
  };
}

export const VOLUME_SLIDER_DEMO_COPY: Readonly<
  Record<Locale, VolumeSliderDemoCopy>
> = {
  ru: {
    useCases: ['Дать пользователю менять громкость ползунком.'],
    hint: 'Все слайдеры привязаны к одному <code>VideoService</code>: изменение в одном примере сразу видно в остальных. Под каждым примером — блок «Код примера».',
    titles: {
      basic: 'Базовый: видео и слайдер через VideoService',
      custom: 'Свои цвета и размеры',
      vertical: 'Вертикальный вид',
    },
    notes: {
      basic:
        'Слайдер только эмитит <code>volumeChange</code>, а <code>video.setVolume()</code> вызывает родитель. Mute — отдельная кнопка: при выключенном звуке слайдер продолжает показывать громкость, а не ноль.',
      custom:
        'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>.',
      vertical:
        'Ориентация — это раскладка потребителя, а не Input компонента: слайдер повёрнут на <code>-90deg</code>, поэтому заливка растёт снизу вверх.',
    },
    mute: 'Без звука',
    unmute: 'Включить звук',
    volumeAriaLabel: 'Громкость видео',
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>

<ngx-volume-slider
  [volume]="video.volume()"
  (volumeChange)="video.setVolume($event)"
/>

<!-- mute — отдельная кнопка, слайдер его не заменяет -->
<button type="button" (click)="video.toggleMute()">
  {{ video.muted() ? 'Включить звук' : 'Без звука' }}
</button>`,

      custom: `<!-- player.component.html -->
<ngx-volume-slider
  customClass="my-volume"
  [volume]="video.volume()"
  (volumeChange)="video.setVolume($event)"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.my-volume {
  --ngx-volume-width: 180px;
  --ngx-volume-track-height: 6px;
  --ngx-volume-track-color: rgba(255, 255, 255, 0.2);
  --ngx-volume-fill-color: #34d399;
  --ngx-volume-thumb-color: #34d399;
  --ngx-volume-thumb-hover-color: #6ee7b7;
  --ngx-volume-thumb-size: 18px;
}`,

      vertical: `<!-- player.component.html -->
<div class="player__volume">
  <ngx-volume-slider
    customClass="my-volume-vertical"
    [volume]="video.volume()"
    (volumeChange)="video.setVolume($event)"
  />
</div>

/* player.component.scss */
.player__volume {
  display: grid;
  place-items: center;
  height: 160px;
}

.my-volume-vertical {
  --ngx-volume-width: 140px;
  transform: rotate(-90deg);
}`,
    },
  },
  en: {
    useCases: ['Let users adjust the volume with a slider.'],
    hint: 'All sliders are bound to the same <code>VideoService</code>: a change in one example is immediately visible in the others. Each example has a "Code example" block.',
    titles: {
      basic: 'Basic: video and slider via VideoService',
      custom: 'Custom colors and sizes',
      vertical: 'Vertical view',
    },
    notes: {
      basic:
        'The slider only emits <code>volumeChange</code>; the parent calls <code>video.setVolume()</code>. Mute is a separate button: when the sound is off, the slider keeps showing the volume rather than zero.',
      custom:
        'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>.',
      vertical:
        "Orientation is the consumer's layout, not a component input: the slider is rotated by <code>-90deg</code>, so the fill grows from bottom to top.",
    },
    mute: 'Mute',
    unmute: 'Unmute',
    volumeAriaLabel: 'Video volume',
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>

<ngx-volume-slider
  [volume]="video.volume()"
  (volumeChange)="video.setVolume($event)"
/>

<!-- mute is a separate button; the slider does not replace it -->
<button type="button" (click)="video.toggleMute()">
  {{ video.muted() ? 'Unmute' : 'Mute' }}
</button>`,

      custom: `<!-- player.component.html -->
<ngx-volume-slider
  customClass="my-volume"
  [volume]="video.volume()"
  (volumeChange)="video.setVolume($event)"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-volume {
  --ngx-volume-width: 180px;
  --ngx-volume-track-height: 6px;
  --ngx-volume-track-color: rgba(255, 255, 255, 0.2);
  --ngx-volume-fill-color: #34d399;
  --ngx-volume-thumb-color: #34d399;
  --ngx-volume-thumb-hover-color: #6ee7b7;
  --ngx-volume-thumb-size: 18px;
}`,

      vertical: `<!-- player.component.html -->
<div class="player__volume">
  <ngx-volume-slider
    customClass="my-volume-vertical"
    [volume]="video.volume()"
    (volumeChange)="video.setVolume($event)"
  />
</div>

/* player.component.scss */
.player__volume {
  display: grid;
  place-items: center;
  height: 160px;
}

.my-volume-vertical {
  --ngx-volume-width: 140px;
  transform: rotate(-90deg);
}`,
    },
  },
};
