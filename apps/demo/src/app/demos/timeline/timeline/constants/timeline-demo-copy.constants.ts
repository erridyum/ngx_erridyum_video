import type { Locale } from '../../../../i18n/types/locale.type';

export interface TimelineDemoSectionCopy {
  readonly title: string;
  readonly note: string;
}

export interface TimelineDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly status: {
    readonly stateLabel: string;
    readonly scrubLabel: string;
    readonly scrubYes: string;
    readonly scrubNo: string;
  };
  readonly sections: {
    readonly basic: TimelineDemoSectionCopy;
    readonly custom: TimelineDemoSectionCopy;
    readonly scrub: TimelineDemoSectionCopy;
  };
  readonly code: {
    readonly basic: string;
    readonly custom: string;
    readonly scrub: string;
  };
}

/** Тексты демо Timeline на двух локалях. */
export const TIMELINE_DEMO_COPY: Readonly<Record<Locale, TimelineDemoCopy>> = {
  ru: {
    useCases: [
      'Добавить полосу перемотки с прогрессом и буфером.',
      'Дать перематывать мышью, касанием или с клавиатуры.',
      'Получить выбранную позицию, чтобы передать её в VideoService.',
    ],
    hint: 'Таймлайн рисует переданные значения и сообщает наружу о действиях. Под каждым примером — блок «Код примера».',
    status: {
      stateLabel: 'state',
      scrubLabel: 'scrub',
      scrubYes: 'да',
      scrubNo: 'нет',
    },
    sections: {
      basic: {
        title: 'Базовый: видео и таймлайн',
        note: 'Клик или перетаскивание запускают <code>scrubStart</code>. На время жеста видео ставится на паузу, а при отпускании родитель получает <code>seek</code> и возобновляет воспроизведение, если оно шло.',
      },
      custom: {
        title: 'Свои цвета и размер',
        note: 'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>.',
      },
      scrub: {
        title: 'Пауза на время перетаскивания',
        note: '<code>scrubStart</code> и <code>scrubEnd</code> не несут время — это границы жеста. Их удобно использовать для паузы и возобновления.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" (click)="video.toggle()"></video>

<ngx-timeline
  [currentTime]="video.time()"
  [duration]="video.duration()"
  [buffered]="video.buffered()"
  (seek)="video.seek($event)"
/>`,

      custom: `<!-- player.component.html -->
<ngx-timeline
  customClass="my-timeline"
  [currentTime]="video.time()"
  [duration]="video.duration()"
  [buffered]="video.buffered()"
  (seek)="video.seek($event)"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.my-timeline {
  --ngx-timeline-height: 6px;
  --ngx-timeline-progress-color: #34d399;
  --ngx-timeline-buffered-color: rgba(52, 211, 153, 0.4);
  --ngx-timeline-thumb-color: #34d399;
  --ngx-timeline-thumb-size: 18px;
}`,

      scrub: `<!-- player.component.html -->
<ngx-timeline
  [currentTime]="video.time()"
  [duration]="video.duration()"
  (seek)="video.seek($event)"
  (scrubStart)="onScrubStart()"
  (scrubEnd)="onScrubEnd()"
/>

// player.component.ts
private wasPlaying = false;

onScrubStart(): void {
  this.wasPlaying = this.video.isPlaying();
  this.video.pause();
}

onScrubEnd(): void {
  if (this.wasPlaying) {
    void this.video.play();
  }

  this.wasPlaying = false;
}`,
    },
  },
  en: {
    useCases: [
      'Add a seek bar with progress and buffering.',
      'Let users seek with mouse, touch, or keyboard.',
      'Report the chosen position so you can pass it to VideoService.',
    ],
    hint: 'The timeline renders the values you pass in and reports gestures outward. Each example is followed by a "Code example" block.',
    status: {
      stateLabel: 'state',
      scrubLabel: 'scrub',
      scrubYes: 'yes',
      scrubNo: 'no',
    },
    sections: {
      basic: {
        title: 'Basic: video and timeline',
        note: 'Clicking or dragging emits <code>scrubStart</code>. The video is paused for the duration of the gesture; on release the parent receives <code>seek</code> and resumes playback if it was playing.',
      },
      custom: {
        title: 'Custom colors and size',
        note: 'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>.',
      },
      scrub: {
        title: 'Pause while dragging',
        note: '<code>scrubStart</code> and <code>scrubEnd</code> carry no time — they are the gesture boundaries. They are handy for pausing and resuming.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<video ngxVideo [src]="src" (click)="video.toggle()"></video>

<ngx-timeline
  [currentTime]="video.time()"
  [duration]="video.duration()"
  [buffered]="video.buffered()"
  (seek)="video.seek($event)"
/>`,

      custom: `<!-- player.component.html -->
<ngx-timeline
  customClass="my-timeline"
  [currentTime]="video.time()"
  [duration]="video.duration()"
  [buffered]="video.buffered()"
  (seek)="video.seek($event)"
/>

/* player.component.scss — scoped styles, no ::ng-deep */
.my-timeline {
  --ngx-timeline-height: 6px;
  --ngx-timeline-progress-color: #34d399;
  --ngx-timeline-buffered-color: rgba(52, 211, 153, 0.4);
  --ngx-timeline-thumb-color: #34d399;
  --ngx-timeline-thumb-size: 18px;
}`,

      scrub: `<!-- player.component.html -->
<ngx-timeline
  [currentTime]="video.time()"
  [duration]="video.duration()"
  (seek)="video.seek($event)"
  (scrubStart)="onScrubStart()"
  (scrubEnd)="onScrubEnd()"
/>

// player.component.ts
private wasPlaying = false;

onScrubStart(): void {
  this.wasPlaying = this.video.isPlaying();
  this.video.pause();
}

onScrubEnd(): void {
  if (this.wasPlaying) {
    void this.video.play();
  }

  this.wasPlaying = false;
}`,
    },
  },
};
