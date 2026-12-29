import type { Locale } from '../../../../i18n/types/locale.type';

interface SpeedControlDemoExampleCopy {
  readonly title: string;
  readonly text: string;
}

interface SpeedControlDemoCodeCopy {
  readonly basic: string;
  readonly apply: string;
  readonly custom: string;
}

/** Тексты демо SpeedControl; подписи с разметкой хранятся как HTML. */
export interface SpeedControlDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly speedLabel: string;
  readonly customClassToggle: string;
  readonly note: string;
  readonly examples: {
    readonly basic: SpeedControlDemoExampleCopy;
    readonly apply: SpeedControlDemoExampleCopy;
    readonly custom: SpeedControlDemoExampleCopy;
  };
  readonly code: SpeedControlDemoCodeCopy;
}

export const SPEED_CONTROL_DEMO_COPY: Readonly<
  Record<Locale, SpeedControlDemoCopy>
> = {
  ru: {
    useCases: ['Дать пользователю выбрать скорость воспроизведения.'],
    hint: 'Скорость меняется через <code>VideoService</code>: компонент только эмитит <code>rateChange</code>, а <code>setPlaybackRate()</code> вызывает демо. Переключатель <code>rates</code> заменяет список на <code>[0.25, 1, 3]</code>, переключатель <code>customClass</code> включает зелёные переменные <code>--ngx-speed-*</code>.',
    speedLabel: 'Скорость',
    customClassToggle: 'customClass + CSS-переменные',
    note: 'Компонент не хранит выбранное значение: после эмита выпадающий список остаётся под управлением <code>video.playbackRate()</code>. Если текущей скорости нет в <code>rates</code>, она добавляется в конец списка — выпадающий список не показывает пустое значение.',
    examples: {
      basic: {
        title: 'Базовая разметка',
        text: 'Компонент принимает текущую скорость и список доступных скоростей. Компонент ничего не знает о <code>VideoService</code> и не применяет скорость сам.',
      },
      apply: {
        title: 'Применение скорости через VideoService',
        text: 'На <code>rateChange</code> родитель вызывает <code>video.setPlaybackRate()</code>. Компонент не хранит значение: новая скорость приходит в него через <code>video.playbackRate()</code>.',
      },
      custom: {
        title: 'customClass и CSS-переменные',
        text: 'Класс вешается на хост-элемент, поэтому переменные переопределяются обычными scoped-стилями — без <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);
readonly rates = signal<readonly number[]>([0.5, 1, 1.5, 2]);

<!-- player.component.html -->
<ngx-speed-control
  [playbackRate]="video.playbackRate()"
  [rates]="rates()"
  [customClass]="speedClass()"
  (rateChange)="onRateChange($event)"
/>`,

      apply: `// player.component.ts
readonly video = inject(VideoService);

protected onRateChange(rate: number): void {
  this.video.setPlaybackRate(rate);
}

<!-- player.component.html -->
<ngx-speed-control
  [playbackRate]="video.playbackRate()"
  (rateChange)="onRateChange($event)"
/>`,

      custom: `<!-- player.component.html -->
<ngx-speed-control
  customClass="my-speed"
  [playbackRate]="video.playbackRate()"
  [rates]="rates()"
  (rateChange)="onRateChange($event)"
/>

/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-speed {
  --ngx-speed-bg: #064e3b;
  --ngx-speed-color: #d1fae5;
  --ngx-speed-border-color: #059669;
  --ngx-speed-border-radius: 999px;
  --ngx-speed-padding: 0.375rem 0.75rem;
  --ngx-speed-font-size: 0.875rem;
  --ngx-speed-focus-color: #34d399;
}`,
    },
  },
  en: {
    useCases: ['Let users choose the playback speed.'],
    hint: 'The playback speed is changed via <code>VideoService</code>: the component only emits <code>rateChange</code>, and the demo calls <code>setPlaybackRate()</code>. The <code>rates</code> toggle replaces the list with <code>[0.25, 1, 3]</code>; the <code>customClass</code> toggle enables the green <code>--ngx-speed-*</code> variables.',
    speedLabel: 'Speed',
    customClassToggle: 'customClass + CSS variables',
    note: 'The component does not store the selected value: after the emit, the select stays under the control of <code>video.playbackRate()</code>. If the current rate is not in <code>rates</code>, it is appended to the end of the list — the select never shows an empty value.',
    examples: {
      basic: {
        title: 'Basic markup',
        text: 'The selector takes the current rate and the list of available rates. The component knows nothing about <code>VideoService</code> and does not apply the rate itself.',
      },
      apply: {
        title: 'Applying the speed via VideoService',
        text: 'On <code>rateChange</code>, the parent calls <code>video.setPlaybackRate()</code>. The component stays controlled: the new value comes back to it through <code>video.playbackRate()</code>.',
      },
      custom: {
        title: 'customClass and CSS variables',
        text: 'The class is applied to the host element, so the variables are overridden with regular scoped styles — no <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);
readonly rates = signal<readonly number[]>([0.5, 1, 1.5, 2]);

<!-- player.component.html -->
<ngx-speed-control
  [playbackRate]="video.playbackRate()"
  [rates]="rates()"
  [customClass]="speedClass()"
  (rateChange)="onRateChange($event)"
/>`,

      apply: `// player.component.ts
readonly video = inject(VideoService);

protected onRateChange(rate: number): void {
  this.video.setPlaybackRate(rate);
}

<!-- player.component.html -->
<ngx-speed-control
  [playbackRate]="video.playbackRate()"
  (rateChange)="onRateChange($event)"
/>`,

      custom: `<!-- player.component.html -->
<ngx-speed-control
  customClass="my-speed"
  [playbackRate]="video.playbackRate()"
  [rates]="rates()"
  (rateChange)="onRateChange($event)"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-speed {
  --ngx-speed-bg: #064e3b;
  --ngx-speed-color: #d1fae5;
  --ngx-speed-border-color: #059669;
  --ngx-speed-border-radius: 999px;
  --ngx-speed-padding: 0.375rem 0.75rem;
  --ngx-speed-font-size: 0.875rem;
  --ngx-speed-focus-color: #34d399;
}`,
    },
  },
};
