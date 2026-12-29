import type { Locale } from '../../../../i18n/types/locale.type';

interface ErrorDisplayDemoExampleCopy {
  readonly title: string;
  readonly text: string;
}

interface ErrorDisplayDemoCodeCopy {
  readonly basic: string;
  readonly retry: string;
  readonly custom: string;
}

/** Тексты демо ErrorDisplay; подписи с разметкой хранятся как HTML. */
export interface ErrorDisplayDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly showErrorButton: string;
  readonly customClassToggle: string;
  readonly note: string;
  readonly examples: {
    readonly basic: ErrorDisplayDemoExampleCopy;
    readonly retry: ErrorDisplayDemoExampleCopy;
    readonly custom: ErrorDisplayDemoExampleCopy;
  };
  readonly code: ErrorDisplayDemoCodeCopy;
}

export const ERROR_DISPLAY_DEMO_COPY: Readonly<
  Record<Locale, ErrorDisplayDemoCopy>
> = {
  ru: {
    useCases: [
      'Показать сообщение, если видео не загрузилось или не запустилось.',
    ],
    hint: 'Ошибка симулируется сигналом, реальный сетевой сбой не нужен. Нажмите «Показать ошибку», чтобы увидеть карточку; «Повторить» скрывает её и запускает видео. Переключатель включает <code>customClass</code> с переменными <code>--ngx-error-*</code>.',
    showErrorButton: 'Показать ошибку',
    customClassToggle: 'customClass + CSS-переменные',
    note: 'Пока <code>demoError</code> равен <code>null</code>, карточки нет в DOM. Клик по «Повторить» только эмитит <code>retry</code>: сигнал очищается и <code>video.play()</code> вызывает родитель.',
    examples: {
      basic: {
        title: 'Базовая разметка',
        text: 'Контейнер плеера — <code>position: relative</code>, карточка растянута по нему через <code>position: absolute; inset: 0</code>. Ошибка приходит снаружи, чаще всего из <code>video.error()</code>.',
      },
      retry: {
        title: 'Обработка retry',
        text: 'Компонент не знает, как исправлять ошибку. Родитель очищает своё состояние и решает, что запускать дальше.',
      },
      custom: {
        title: 'customClass и CSS-переменные',
        text: 'Класс вешается на хост-элемент, поэтому переменные переопределяются обычными scoped-стилями — без <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-error-display
    [error]="video.error()"
    (retry)="onRetry()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}`,

      retry: `// player.component.ts
readonly video = inject(VideoService);
readonly demoError = signal<VideoError | null>(null);

protected onRetry(): void {
  this.demoError.set(null);
  void this.video.play();
}

<!-- player.component.html -->
<ngx-error-display
  [error]="demoError()"
  (retry)="onRetry()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-error-display
  customClass="my-error"
  [error]="demoError()"
  (retry)="onRetry()"
/>

/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-error {
  --ngx-error-bg: #7f1d1d;
  --ngx-error-color: #fef2f2;
  --ngx-error-border-radius: 16px;
  --ngx-error-button-bg: #fecaca;
  --ngx-error-button-hover-bg: #fca5a5;
  --ngx-error-button-color: #7f1d1d;
  --ngx-error-focus-color: #fca5a5;
}`,
    },
  },
  en: {
    useCases: ['Show a message when the video fails to load or play.'],
    hint: 'The error is simulated with a signal, so no real network failure is needed. Press "Show error" to see the card; "Retry" hides it and starts the video. The toggle enables <code>customClass</code> with the <code>--ngx-error-*</code> variables.',
    showErrorButton: 'Show error',
    customClassToggle: 'customClass + CSS variables',
    note: 'While <code>demoError</code> is <code>null</code>, the card is not in the DOM. Clicking "Retry" only emits <code>retry</code>: the parent clears the signal and calls <code>video.play()</code>.',
    examples: {
      basic: {
        title: 'Basic markup',
        text: 'The player container is <code>position: relative</code>, and the card stretches across it via <code>position: absolute; inset: 0</code>. The error comes from outside, most often from <code>video.error()</code>.',
      },
      retry: {
        title: 'Handling retry',
        text: 'The component does not know how to fix the error. The parent resets its own state and decides what to start next.',
      },
      custom: {
        title: 'customClass and CSS variables',
        text: 'The class is applied to the host element, so the variables are overridden with regular scoped styles — no <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-error-display
    [error]="video.error()"
    (retry)="onRetry()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}`,

      retry: `// player.component.ts
readonly video = inject(VideoService);
readonly demoError = signal<VideoError | null>(null);

protected onRetry(): void {
  this.demoError.set(null);
  void this.video.play();
}

<!-- player.component.html -->
<ngx-error-display
  [error]="demoError()"
  (retry)="onRetry()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-error-display
  customClass="my-error"
  [error]="demoError()"
  (retry)="onRetry()"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-error {
  --ngx-error-bg: #7f1d1d;
  --ngx-error-color: #fef2f2;
  --ngx-error-border-radius: 16px;
  --ngx-error-button-bg: #fecaca;
  --ngx-error-button-hover-bg: #fca5a5;
  --ngx-error-button-color: #7f1d1d;
  --ngx-error-focus-color: #fca5a5;
}`,
    },
  },
};
