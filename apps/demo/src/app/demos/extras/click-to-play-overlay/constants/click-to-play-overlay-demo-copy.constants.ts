import type { Locale } from '../../../../i18n/types/locale.type';

interface ClickToPlayOverlayDemoExampleCopy {
  readonly title: string;
  readonly text: string;
}

interface ClickToPlayOverlayDemoCodeCopy {
  readonly basic: string;
  readonly icon: string;
  readonly custom: string;
}

/** Тексты демо ClickToPlayOverlay; подписи с разметкой хранятся как HTML. */
export interface ClickToPlayOverlayDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly customIconToggle: string;
  readonly customClassToggle: string;
  readonly note: string;
  readonly examples: {
    readonly basic: ClickToPlayOverlayDemoExampleCopy;
    readonly icon: ClickToPlayOverlayDemoExampleCopy;
    readonly custom: ClickToPlayOverlayDemoExampleCopy;
  };
  readonly code: ClickToPlayOverlayDemoCodeCopy;
}

export const CLICK_TO_PLAY_OVERLAY_DEMO_COPY: Readonly<
  Record<Locale, ClickToPlayOverlayDemoCopy>
> = {
  ru: {
    useCases: [
      'Запускать видео по явному клику пользователя.',
      'Обойти ограничения автозапуска на мобильных устройствах.',
    ],
    hint: 'Оверлей существует только в состояниях <code>idle</code> и <code>paused</code>. Нажмите на него, чтобы запустить видео, и на видео — чтобы поставить паузу. Переключатели ниже включают свою иконку и <code>customClass</code> на том же плеере.',
    customIconToggle: 'Своя иконка',
    customClassToggle: 'customClass + CSS-переменные',
    note: 'Чтобы увидеть изменения, поставьте видео на паузу — при <code>playing</code>, <code>buffering</code>, <code>seeking</code>, <code>ended</code> и <code>error</code> кнопки оверлея нет в DOM.',
    examples: {
      basic: {
        title: 'Базовая разметка',
        text: 'Контейнер плеера — <code>position: relative</code>, оверлей растянут по нему через <code>position: absolute; inset: 0</code>. Клик по оверлею только эмитит <code>play</code>; запуск выполняет родитель.',
      },
      icon: {
        title: 'Своя иконка через iconTemplate',
        text: 'Шаблон заменяет только иконку и получает контекст <code>{ state }</code>. Размер контейнера задаёт переменная <code>--ngx-overlay-icon-size</code>.',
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
  <video
    ngxVideo
    [src]="src"
    playsinline
    (click)="video.pause()"
  ></video>

  <ngx-click-to-play-overlay
    [state]="video.state()"
    (play)="video.play()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}`,

      icon: `<!-- player.component.html -->
<ngx-click-to-play-overlay
  [state]="video.state()"
  [iconTemplate]="customIcon"
  (play)="video.play()"
/>

<ng-template #customIcon let-state="state">
  <span
    class="my-icon"
    [class.my-icon--paused]="state === 'paused'"
  >
    ★
  </span>
</ng-template>

/* player.component.scss */
.my-icon {
  font-size: 1.75rem;
  line-height: 1;
}

.my-icon--paused {
  transform: rotate(12deg);
}`,

      custom: `<!-- player.component.html -->
<ngx-click-to-play-overlay
  customClass="my-overlay"
  [state]="video.state()"
  (play)="video.play()"
/>

/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-overlay {
  --ngx-overlay-size: 96px;
  --ngx-overlay-icon-size: 38%;
  --ngx-overlay-bg: #059669;
  --ngx-overlay-hover-bg: #047857;
  --ngx-overlay-border-radius: 16px;
  --ngx-overlay-focus-color: #34d399;
}`,
    },
  },
  en: {
    useCases: [
      'Start playback from an explicit user click.',
      'Work around autoplay restrictions on mobile devices.',
    ],
    hint: 'The overlay exists only in the <code>idle</code> and <code>paused</code> states. Click it to start the video, and click the video to pause. The toggles below enable a custom icon and <code>customClass</code> on the same player.',
    customIconToggle: 'Custom icon',
    customClassToggle: 'customClass + CSS variables',
    note: 'To see the changes, pause the video — in the <code>playing</code>, <code>buffering</code>, <code>seeking</code>, <code>ended</code>, and <code>error</code> states the overlay button is not in the DOM.',
    examples: {
      basic: {
        title: 'Basic markup',
        text: 'The player container is <code>position: relative</code>, and the overlay stretches across it via <code>position: absolute; inset: 0</code>. A click on the overlay only emits <code>play</code>; the parent starts playback.',
      },
      icon: {
        title: 'Custom icon via iconTemplate',
        text: 'The template replaces only the icon and receives the <code>{ state }</code> context. The container size is set by the <code>--ngx-overlay-icon-size</code> variable.',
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
  <video
    ngxVideo
    [src]="src"
    playsinline
    (click)="video.pause()"
  ></video>

  <ngx-click-to-play-overlay
    [state]="video.state()"
    (play)="video.play()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}`,

      icon: `<!-- player.component.html -->
<ngx-click-to-play-overlay
  [state]="video.state()"
  [iconTemplate]="customIcon"
  (play)="video.play()"
/>

<ng-template #customIcon let-state="state">
  <span
    class="my-icon"
    [class.my-icon--paused]="state === 'paused'"
  >
    ★
  </span>
</ng-template>

/* player.component.scss */
.my-icon {
  font-size: 1.75rem;
  line-height: 1;
}

.my-icon--paused {
  transform: rotate(12deg);
}`,

      custom: `<!-- player.component.html -->
<ngx-click-to-play-overlay
  customClass="my-overlay"
  [state]="video.state()"
  (play)="video.play()"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-overlay {
  --ngx-overlay-size: 96px;
  --ngx-overlay-icon-size: 38%;
  --ngx-overlay-bg: #059669;
  --ngx-overlay-hover-bg: #047857;
  --ngx-overlay-border-radius: 16px;
  --ngx-overlay-focus-color: #34d399;
}`,
    },
  },
};
