import type { Locale } from '../../../../i18n/types/locale.type';

/** Тексты демо BufferingIndicator; подписи с разметкой хранятся как HTML. */
export interface BufferingIndicatorDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly titles: {
    readonly basic: string;
    readonly manual: string;
    readonly custom: string;
    readonly template: string;
  };
  readonly notes: {
    readonly basic: string;
    readonly manual: string;
    readonly custom: string;
    readonly template: string;
  };
  readonly stages: {
    readonly immediate: string;
    readonly delayed: string;
    readonly default: string;
    readonly customClass: string;
    readonly keyframes: string;
  };
  readonly code: {
    readonly basic: string;
    readonly manual: string;
    readonly custom: string;
    readonly template: string;
  };
}

export const BUFFERING_INDICATOR_DEMO_COPY: Readonly<
  Record<Locale, BufferingIndicatorDemoCopy>
> = {
  ru: {
    useCases: [
      'Показать, что видео буферизуется и скоро продолжит воспроизведение.',
      'Не дать индикатору мигать на коротких паузах.',
    ],
    hint: 'Индикатор ничего не решает сам: состояние приходит через Input <code>state</code>. Под каждым примером — блок «Код примера».',
    titles: {
      basic: 'Базовый: индикатор поверх видео',
      manual: 'Состояние задаёт родитель',
      custom: 'Свои размер и цвета',
      template: 'Своя анимация через indicatorTemplate',
    },
    notes: {
      basic:
        "Индикатор виден только при <code>state === 'buffering'</code>. Момент включения определяет <code>VideoService</code>, поэтому на быстром видео спиннер может не успеть появиться. Ниже состояние можно переключить вручную.",
      manual:
        'При задержке <code>300</code> мс индикатор появится, только если буферизация длится дольше: короткие провалы не мигают. По умолчанию <code>delay</code> равен <code>0</code> — показывать сразу.',
      custom:
        'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>. Здесь же задан <code>--ngx-buffering-direction: alternate</code>: спиннер крутится в одну сторону, затем в другую.',
      template:
        'Шаблон заменяет только визуальный спиннер: обёртка с <code>role="status"</code> и скрытым текстом «Загрузка…» остаются за компонентом. Свои <code>@keyframes</code> объявляются в стилях потребителя — Angular скоупит их вместе с шаблоном.',
    },
    stages: {
      immediate: 'delay 0 — сразу',
      delayed: 'delay 300 мс',
      default: 'по умолчанию',
      customClass: 'customClass + alternate',
      keyframes: 'свои @keyframes',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-buffering-indicator [state]="video.state()" />
</div>

/* player.component.scss */
.player {
  position: relative;
}

ngx-buffering-indicator {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}`,

      manual: `<!-- состояние задаёт родитель -->
<ngx-buffering-indicator [state]="state()" />

<!-- показать, только если буферизация длится дольше 300 мс -->
<ngx-buffering-indicator [state]="state()" [delay]="300" />

// state — обычный сигнал родителя:
readonly state = signal<VideoState>('buffering');`,

      custom: `<!-- player.component.html -->
<ngx-buffering-indicator
  customClass="my-buffering"
  [state]="state()"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.my-buffering {
  --ngx-buffering-size: 48px;
  --ngx-buffering-thickness: 4px;
  --ngx-buffering-color: #34d399;
  --ngx-buffering-track-color: rgba(52, 211, 153, 0.25);
  --ngx-buffering-speed: 0.6s;
  --ngx-buffering-easing: ease-in;
  --ngx-buffering-direction: alternate;
}`,

      template: `<!-- player.component.html -->
<ngx-buffering-indicator
  [state]="video.state()"
  [indicatorTemplate]="myIndicator"
/>

<ng-template #myIndicator>
  <span class="my-indicator"></span>
</ng-template>

/* player.component.scss — свои @keyframes в стилях потребителя */
.my-indicator {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(#34d399 0 30%, rgba(52, 211, 153, 0.2) 0);
  animation: my-indicator-pulse 0.8s ease-in-out infinite alternate;
}

@keyframes my-indicator-pulse {
  from {
    transform: scale(0.7);
    opacity: 0.5;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}`,
    },
  },
  en: {
    useCases: [
      'Show that the video is buffering and will resume shortly.',
      'Avoid flicker during brief stalls.',
    ],
    hint: 'The indicator decides nothing on its own: the state arrives through the <code>state</code> input. Each example has a "Code example" block.',
    titles: {
      basic: 'Basic: indicator over the video',
      manual: 'The parent sets the state',
      custom: 'Custom size and colors',
      template: 'Custom animation via indicatorTemplate',
    },
    notes: {
      basic:
        "The indicator is visible only when <code>state === 'buffering'</code>. The moment buffering starts is determined by <code>VideoService</code>, so the spinner may not have time to appear on a fast video. Below you can switch the state by hand.",
      manual:
        'With <code>delay</code> set to <code>300</code> ms, the indicator appears only if buffering lasts longer: short gaps do not flicker. By default, <code>delay</code> is <code>0</code> — show immediately.',
      custom:
        'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>. Here <code>--ngx-buffering-direction: alternate</code> is also set: the spinner turns one way, then the other.',
      template: `The template replaces only the visual spinner: the <code>role="status"</code> wrapper and the hidden "Loading…" text stay with the component. Custom <code>@keyframes</code> are declared in the consumer's styles — Angular scopes them together with the template.`,
    },
    stages: {
      immediate: 'delay 0 — immediate',
      delayed: 'delay 300 ms',
      default: 'default',
      customClass: 'customClass + alternate',
      keyframes: 'custom @keyframes',
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-buffering-indicator [state]="video.state()" />
</div>

/* player.component.scss */
.player {
  position: relative;
}

ngx-buffering-indicator {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}`,

      manual: `<!-- the parent sets the state -->
<ngx-buffering-indicator [state]="state()" />

<!-- show only if buffering lasts longer than 300 ms -->
<ngx-buffering-indicator [state]="state()" [delay]="300" />

// state is a regular signal in the parent:
readonly state = signal<VideoState>('buffering');`,

      custom: `<!-- player.component.html -->
<ngx-buffering-indicator
  customClass="my-buffering"
  [state]="state()"
/>

/* player.component.scss — regular scoped styles, no ::ng-deep */
.my-buffering {
  --ngx-buffering-size: 48px;
  --ngx-buffering-thickness: 4px;
  --ngx-buffering-color: #34d399;
  --ngx-buffering-track-color: rgba(52, 211, 153, 0.25);
  --ngx-buffering-speed: 0.6s;
  --ngx-buffering-easing: ease-in;
  --ngx-buffering-direction: alternate;
}`,

      template: `<!-- player.component.html -->
<ngx-buffering-indicator
  [state]="video.state()"
  [indicatorTemplate]="myIndicator"
/>

<ng-template #myIndicator>
  <span class="my-indicator"></span>
</ng-template>

/* player.component.scss — custom @keyframes in the consumer's styles */
.my-indicator {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(#34d399 0 30%, rgba(52, 211, 153, 0.2) 0);
  animation: my-indicator-pulse 0.8s ease-in-out infinite alternate;
}

@keyframes my-indicator-pulse {
  from {
    transform: scale(0.7);
    opacity: 0.5;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}`,
    },
  },
};
