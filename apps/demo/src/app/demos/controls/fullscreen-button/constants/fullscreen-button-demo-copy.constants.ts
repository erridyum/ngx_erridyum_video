import type { Locale } from '../../../../i18n/types/locale.type';

/** Тексты демо FullscreenButton; подписи с разметкой хранятся как HTML. */
export interface FullscreenButtonDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly titles: {
    readonly basic: string;
    readonly custom: string;
    readonly icon: string;
  };
  readonly notes: {
    readonly basic: string;
    readonly custom: string;
    readonly icon: string;
  };
  readonly status: {
    readonly fullscreen: string;
    readonly normal: string;
  };
  readonly state: {
    readonly yes: string;
    readonly no: string;
  };
  readonly code: {
    readonly basic: string;
    readonly custom: string;
    readonly icon: string;
  };
}

export const FULLSCREEN_BUTTON_DEMO_COPY: Readonly<
  Record<Locale, FullscreenButtonDemoCopy>
> = {
  ru: {
    useCases: ['Добавить в плеер кнопку полноэкранного режима.'],
    hint: 'Состояние приходит из <code>VideoService</code>, а запрос выполняет <code>video.toggleFullscreen()</code> в обработчике родителя. Под каждым примером — блок «Код примера».',
    titles: {
      basic: 'Базовый: кнопка на плеере',
      custom: 'Свои размер и цвета',
      icon: 'Своя иконка через ng-template',
    },
    notes: {
      basic:
        'Кнопка только эмитит <code>toggle</code>: вызов <code>requestFullscreen()</code> и выход из режима — задача <code>VideoService</code>. В полноэкранном режиме виден сам <code>&lt;video&gt;</code>, поэтому выйти можно клавишей Esc.',
      custom:
        'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>.',
      icon: 'В шаблон передаётся контекст <code>FullscreenButtonIconContext</code> с полем <code>fullscreen</code>.',
    },
    status: {
      fullscreen: 'полноэкранный режим',
      normal: 'обычный режим — клик по кнопке развернёт видео',
    },
    state: {
      yes: 'да',
      no: 'нет',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>

<ngx-fullscreen-button
  [fullscreen]="video.fullscreen()"
  (toggle)="video.toggleFullscreen()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-fullscreen-button
  customClass="my-fullscreen"
  [fullscreen]="video.fullscreen()"
  (toggle)="video.toggleFullscreen()"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.my-fullscreen {
  --ngx-fullscreen-size: 40px;
  --ngx-fullscreen-bg: transparent;
  --ngx-fullscreen-hover-bg: rgba(255, 255, 255, 0.15);
  --ngx-fullscreen-border-radius: 8px;
}`,

      icon: `<!-- player.component.html -->
<ngx-fullscreen-button
  [fullscreen]="video.fullscreen()"
  [iconTemplate]="myIcon"
  (toggle)="video.toggleFullscreen()"
/>

<ng-template #myIcon let-fullscreen="fullscreen">
  <span class="my-icon">{{ fullscreen ? '⤡' : '⤢' }}</span>
</ng-template>`,
    },
  },
  en: {
    useCases: ['Add a fullscreen button to the player.'],
    hint: 'State comes from <code>VideoService</code>, while the parent handler makes the request with <code>video.toggleFullscreen()</code>. Each example has a "Code example" block.',
    titles: {
      basic: 'Basic: button on the player',
      custom: 'Custom size and colors',
      icon: 'Custom icon via ng-template',
    },
    notes: {
      basic:
        'The button only emits <code>toggle</code>: calling <code>requestFullscreen()</code> and exiting the mode are up to <code>VideoService</code>. In fullscreen mode the <code>&lt;video&gt;</code> itself is visible, so you can exit with the Esc key.',
      custom:
        'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>.',
      icon: 'The template receives the <code>FullscreenButtonIconContext</code> context with a <code>fullscreen</code> field.',
    },
    status: {
      fullscreen: 'fullscreen mode',
      normal: 'normal mode — click the button to enter fullscreen',
    },
    state: {
      yes: 'yes',
      no: 'no',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>

<ngx-fullscreen-button
  [fullscreen]="video.fullscreen()"
  (toggle)="video.toggleFullscreen()"
/>`,

      custom: `<!-- player.component.html -->
<ngx-fullscreen-button
  customClass="my-fullscreen"
  [fullscreen]="video.fullscreen()"
  (toggle)="video.toggleFullscreen()"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-fullscreen {
  --ngx-fullscreen-size: 40px;
  --ngx-fullscreen-bg: transparent;
  --ngx-fullscreen-hover-bg: rgba(255, 255, 255, 0.15);
  --ngx-fullscreen-border-radius: 8px;
}`,

      icon: `<!-- player.component.html -->
<ngx-fullscreen-button
  [fullscreen]="video.fullscreen()"
  [iconTemplate]="myIcon"
  (toggle)="video.toggleFullscreen()"
/>

<ng-template #myIcon let-fullscreen="fullscreen">
  <span class="my-icon">{{ fullscreen ? '⤡' : '⤢' }}</span>
</ng-template>`,
    },
  },
};
