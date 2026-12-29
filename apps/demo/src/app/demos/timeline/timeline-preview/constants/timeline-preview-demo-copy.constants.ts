import type { Locale } from '../../../../i18n/types/locale.type';

export interface TimelinePreviewDemoSectionCopy {
  readonly title: string;
  readonly note: string;
}

export interface TimelinePreviewDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly previewToggle: {
    readonly disable: string;
    readonly enable: string;
  };
  readonly previewStatus: {
    readonly label: string;
    readonly on: string;
    readonly off: string;
  };
  readonly sections: {
    readonly basic: TimelinePreviewDemoSectionCopy;
    readonly disable: TimelinePreviewDemoSectionCopy;
    readonly style: TimelinePreviewDemoSectionCopy;
  };
  readonly code: {
    readonly basic: string;
    readonly disable: string;
    readonly style: string;
  };
}

/** Тексты демо TimelinePreview на двух локалях. */
export const TIMELINE_PREVIEW_DEMO_COPY: Readonly<
  Record<Locale, TimelinePreviewDemoCopy>
> = {
  ru: {
    useCases: ['Показать кадр в точке таймлайна, на которую наведён курсор.'],
    hint: 'Наведите курсор на таймлайн — над полосой появится кадр из выбранного момента. Под примерами — блоки «Код примера».',
    previewToggle: {
      disable: 'Отключить превью',
      enable: 'Включить превью',
    },
    previewStatus: {
      label: 'preview',
      on: 'включено',
      off: 'выключено',
    },
    sections: {
      basic: {
        title: 'Пример плеера с превью',
        note: 'При выключении компонент не создаёт скрытое видео и не делает seek — нагрузка пропадает полностью, а не только скрывается картинка.',
      },
      disable: {
        title: 'Отключение превью',
        note: 'Достаточно передать <code>[enabled]="false"</code> в <code>ngx-timeline-preview</code>. Таймлайн и перемотка продолжают работать.',
      },
      style: {
        title: 'Свои размер и оформление',
        note: 'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<ngx-timeline
  [currentTime]="video.time()"
  [duration]="video.duration()"
  [previewTemplate]="preview"
  (seek)="video.seek($event)"
/>

<ng-template #preview let-time="time">
  <ngx-timeline-preview [time]="time" [src]="src" />
</ng-template>`,

      disable: `// player.component.ts
readonly previewEnabled = signal(true);

<!-- player.component.html -->
<ngx-timeline
  [duration]="video.duration()"
  [currentTime]="video.time()"
  [previewTemplate]="preview"
  (seek)="video.seek($event)"
/>

<ng-template #preview let-time="time">
  <ngx-timeline-preview
    [time]="time"
    [src]="src"
    [enabled]="previewEnabled()"
  />
</ng-template>

<button type="button" (click)="previewEnabled.set(!previewEnabled())">
  {{ previewEnabled() ? 'Отключить превью' : 'Включить превью' }}
</button>`,

      style: `<!-- player.component.html -->
<ngx-timeline-preview
  customClass="my-preview"
  [time]="time"
  [src]="src"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.my-preview {
  --ngx-timeline-preview-width: 200px;
  --ngx-timeline-preview-radius: 0.5rem;
  --ngx-timeline-preview-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}`,
    },
  },
  en: {
    useCases: ['Show a frame at the hovered point on the timeline.'],
    hint: 'Hover over the timeline and a frame from the selected moment appears above the bar. Each example is followed by a "Code example" block.',
    previewToggle: {
      disable: 'Disable preview',
      enable: 'Enable preview',
    },
    previewStatus: {
      label: 'preview',
      on: 'enabled',
      off: 'disabled',
    },
    sections: {
      basic: {
        title: 'Player example with preview',
        note: 'When disabled, the component does not create the hidden video and does not seek — the load disappears completely, not just the picture.',
      },
      disable: {
        title: 'Disabling the preview',
        note: 'Just pass <code>[enabled]="false"</code> to <code>ngx-timeline-preview</code>. The timeline and seeking keep working.',
      },
      style: {
        title: 'Custom size and styling',
        note: 'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<ngx-timeline
  [currentTime]="video.time()"
  [duration]="video.duration()"
  [previewTemplate]="preview"
  (seek)="video.seek($event)"
/>

<ng-template #preview let-time="time">
  <ngx-timeline-preview [time]="time" [src]="src" />
</ng-template>`,

      disable: `// player.component.ts
readonly previewEnabled = signal(true);

<!-- player.component.html -->
<ngx-timeline
  [duration]="video.duration()"
  [currentTime]="video.time()"
  [previewTemplate]="preview"
  (seek)="video.seek($event)"
/>

<ng-template #preview let-time="time">
  <ngx-timeline-preview
    [time]="time"
    [src]="src"
    [enabled]="previewEnabled()"
  />
</ng-template>

<button type="button" (click)="previewEnabled.set(!previewEnabled())">
  {{ previewEnabled() ? 'Disable preview' : 'Enable preview' }}
</button>`,

      style: `<!-- player.component.html -->
<ngx-timeline-preview
  customClass="my-preview"
  [time]="time"
  [src]="src"
/>

/* player.component.scss — scoped styles, no ::ng-deep */
.my-preview {
  --ngx-timeline-preview-width: 200px;
  --ngx-timeline-preview-radius: 0.5rem;
  --ngx-timeline-preview-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}`,
    },
  },
};
