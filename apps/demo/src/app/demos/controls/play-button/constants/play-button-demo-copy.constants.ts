import type { Locale } from '../../../../i18n/types/locale.type';

/** Тексты демо PlayButton; подписи с разметкой хранятся как HTML. */
export interface PlayButtonDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly titles: {
    readonly basic: string;
    readonly custom: string;
    readonly icon: string;
    readonly center: string;
    readonly controlsBar: string;
  };
  readonly notes: {
    readonly custom: string;
    readonly icon: string;
    readonly center: string;
    readonly controlsBar: string;
  };
  readonly code: {
    readonly basic: string;
    readonly custom: string;
    readonly icon: string;
    readonly center: string;
    readonly controlsBar: string;
  };
}

export const PLAY_BUTTON_DEMO_COPY: Readonly<
  Record<Locale, PlayButtonDemoCopy>
> = {
  ru: {
    useCases: ['Добавить основную кнопку «играть/пауза».'],
    hint: 'Под каждым примером — блок «Код примера»: HTML и SCSS можно скопировать в свой проект.',
    titles: {
      basic: 'Стандартная кнопка',
      custom: 'Свои размер и цвета',
      icon: 'Своя иконка через ng-template',
      center: 'Поверх видео по центру',
      controlsBar: 'В панели снизу, как в YouTube и VK',
    },
    notes: {
      custom:
        'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>.',
      icon: 'В шаблон передаётся контекст <code>PlayButtonIconContext</code>: <code>playing</code> и <code>state</code>.',
      center:
        'Контейнер плеера — <code>position: relative</code>, кнопка — <code>position: absolute</code> с центрированием через <code>translate(-50%, -50%)</code>.',
      controlsBar:
        'Панель контролов прижата к нижней кромке и появляется при наведении на плеер или фокусе внутри неё.',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" (click)="video.toggle()"></video>

<ngx-play-button
  [state]="video.state()"
  (toggle)="video.toggle()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-play-button
  customClass="my-play"
  [state]="video.state()"
  (toggle)="video.toggle()"
/>

/* player.component.scss */
.my-play {
  --ngx-play-size: 64px;
  --ngx-play-icon-size: 45%;
  --ngx-play-bg: #059669;
  --ngx-play-hover-bg: #047857;
  --ngx-play-border-radius: 12px;
}`,

      icon: `<!-- player.component.html -->
<ngx-play-button
  [state]="video.state()"
  [iconTemplate]="myIcon"
  (toggle)="video.toggle()"
/>

<ng-template #myIcon let-playing="playing" let-state="state">
  <span class="my-icon">{{ playing ? '⏸' : '▶' }}</span>
</ng-template>`,

      center: `<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-play-button
    customClass="player__play"
    [state]="video.state()"
    (toggle)="video.toggle()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}

.player__play {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  transform: translate(-50%, -50%);

  --ngx-play-size: 72px;
  --ngx-play-bg: rgba(0, 0, 0, 0.5);
  --ngx-play-hover-bg: rgba(0, 0, 0, 0.75);
}`,

      controlsBar: `<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <div class="player__controls">
    <ngx-play-button [state]="video.state()" (toggle)="video.toggle()" />
  </div>
</div>

/* player.component.scss */
.player {
  position: relative;
}

.player__controls {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
  opacity: 0;
  transition: opacity 0.2s ease;
}

.player:hover .player__controls,
.player:focus-within .player__controls {
  opacity: 1;
}`,
    },
  },
  en: {
    useCases: ['Add the main play/pause button.'],
    hint: 'Each example has a "Code example" block: copy the HTML and SCSS into your project.',
    titles: {
      basic: 'Default button',
      custom: 'Custom size and colors',
      icon: 'Custom icon via ng-template',
      center: 'Centered over the video',
      controlsBar: 'In the bottom control bar, like YouTube and VK',
    },
    notes: {
      custom:
        'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>.',
      icon: 'The template receives the <code>PlayButtonIconContext</code> context: <code>playing</code> and <code>state</code>.',
      center:
        'The player container is <code>position: relative</code>, and the button is <code>position: absolute</code>, centered with <code>translate(-50%, -50%)</code>.',
      controlsBar:
        'The control bar sits at the bottom edge and appears when you hover over the player or focus inside it.',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" (click)="video.toggle()"></video>

<ngx-play-button
  [state]="video.state()"
  (toggle)="video.toggle()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-play-button
  customClass="my-play"
  [state]="video.state()"
  (toggle)="video.toggle()"
/>

/* player.component.scss */
.my-play {
  --ngx-play-size: 64px;
  --ngx-play-icon-size: 45%;
  --ngx-play-bg: #059669;
  --ngx-play-hover-bg: #047857;
  --ngx-play-border-radius: 12px;
}`,

      icon: `<!-- player.component.html -->
<ngx-play-button
  [state]="video.state()"
  [iconTemplate]="myIcon"
  (toggle)="video.toggle()"
/>

<ng-template #myIcon let-playing="playing" let-state="state">
  <span class="my-icon">{{ playing ? '⏸' : '▶' }}</span>
</ng-template>`,

      center: `<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-play-button
    customClass="player__play"
    [state]="video.state()"
    (toggle)="video.toggle()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}

.player__play {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  transform: translate(-50%, -50%);

  --ngx-play-size: 72px;
  --ngx-play-bg: rgba(0, 0, 0, 0.5);
  --ngx-play-hover-bg: rgba(0, 0, 0, 0.75);
}`,

      controlsBar: `<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <div class="player__controls">
    <ngx-play-button [state]="video.state()" (toggle)="video.toggle()" />
  </div>
</div>

/* player.component.scss */
.player {
  position: relative;
}

.player__controls {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
  opacity: 0;
  transition: opacity 0.2s ease;
}

.player:hover .player__controls,
.player:focus-within .player__controls {
  opacity: 1;
}`,
    },
  },
};
