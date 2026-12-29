import type { Locale } from '../../../../i18n/types/locale.type';

export interface ChapterMarkersDemoChapterCopy {
  readonly id: string;
  readonly time: number;
  readonly title: string;
}

export interface ChapterMarkersDemoSectionCopy {
  readonly title: string;
  readonly note: string;
}

export interface ChapterMarkersDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly status: {
    readonly stateLabel: string;
  };
  readonly selectedLabel: string;
  readonly chapters: readonly ChapterMarkersDemoChapterCopy[];
  readonly sections: {
    readonly basic: ChapterMarkersDemoSectionCopy;
    readonly select: ChapterMarkersDemoSectionCopy;
    readonly custom: ChapterMarkersDemoSectionCopy;
  };
  readonly code: {
    readonly basic: string;
    readonly select: string;
    readonly custom: string;
  };
}

/** Тексты демо ChapterMarkers на двух локалях. */
export const CHAPTER_MARKERS_DEMO_COPY: Readonly<
  Record<Locale, ChapterMarkersDemoCopy>
> = {
  ru: {
    useCases: [
      'Показать главы видео метками на таймлайне.',
      'Переходить к нужной главе по клику на метку.',
    ],
    hint: 'Маркеры — это отдельный слой над таймлайном. Наведите или сфокусируйте маркер, чтобы увидеть название и время; клик перематывает к главе.',
    status: {
      stateLabel: 'state',
    },
    selectedLabel: 'выбрано',
    chapters: [
      { id: 'intro', time: 0, title: 'Вступление' },
      { id: 'middle', time: 1.5, title: 'Середина' },
      { id: 'finale', time: 3.5, title: 'Финал' },
    ],
    sections: {
      basic: {
        title: 'Пример плеера с главами',
        note: 'Маркер отдаёт весь объект <code>ChapterInterface</code>, поэтому родитель сразу знает <code>time</code>, <code>title</code> и <code>id</code>. Перемотку применяет <code>video.seek($event.time)</code>.',
      },
      select: {
        title: 'Что приходит в chapterSelect',
        note: 'В отличие от таймлайна, маркеры эмитят не число, а главу целиком. Это удобно для аналитики и показа названия выбранной главы.',
      },
      custom: {
        title: 'Свои цвета и размер',
        note: 'Класс из <code>customClass</code> вешается на хост-элемент, поэтому переменные задаются обычными стилями — без <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly chapters: ChapterInterface[] = [
  { id: 'intro', time: 0, title: 'Вступление' },
  { id: 'middle', time: 120, title: 'Середина' },
  { id: 'finale', time: 300, title: 'Финал' },
];

<!-- player.component.html -->
<div class="timeline-track">
  <ngx-timeline
    [currentTime]="video.time()"
    [duration]="video.duration()"
    (seek)="video.seek($event)"
  />

  <ngx-chapter-markers
    [chapters]="chapters"
    [duration]="video.duration()"
    [currentTime]="video.time()"
    (chapterSelect)="video.seek($event.time)"
  />
</div>

/* player.component.scss */
.timeline-track {
  position: relative;
}`,

      select: `// player.component.ts
onChapterSelect(chapter: ChapterInterface): void {
  this.selectedChapterId.set(chapter.id ?? null);
  this.video.seek(chapter.time);
}

<!-- player.component.html -->
<ngx-chapter-markers
  [chapters]="chapters"
  [duration]="video.duration()"
  [currentTime]="video.time()"
  (chapterSelect)="onChapterSelect($event)"
/>`,

      custom: `<!-- player.component.html -->
<ngx-chapter-markers
  customClass="my-chapters"
  [chapters]="chapters"
  [duration]="video.duration()"
  [currentTime]="video.time()"
  (chapterSelect)="video.seek($event.time)"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.my-chapters {
  --ngx-timeline-chapter-color: #34d399;
  --ngx-timeline-chapter-active-color: #6ee7b7;
  --ngx-timeline-chapter-size: 10px;
  --ngx-timeline-chapter-height: 18px;
  --ngx-timeline-chapter-hit-size: 28px;
}`,
    },
  },
  en: {
    useCases: [
      'Show video chapters as marks on the timeline.',
      'Jump to a chapter by clicking its marker.',
    ],
    hint: 'Markers are a separate layer above the timeline. Hover over or focus a marker to see its title and time; clicking it seeks to the chapter.',
    status: {
      stateLabel: 'state',
    },
    selectedLabel: 'selected',
    chapters: [
      { id: 'intro', time: 0, title: 'Introduction' },
      { id: 'middle', time: 1.5, title: 'Middle' },
      { id: 'finale', time: 3.5, title: 'Finale' },
    ],
    sections: {
      basic: {
        title: 'Player example with chapters',
        note: 'The marker emits the full <code>ChapterInterface</code> object, so the parent immediately gets <code>time</code>, <code>title</code>, and <code>id</code>. Seeking is applied by <code>video.seek($event.time)</code>.',
      },
      select: {
        title: 'What chapterSelect emits',
        note: 'Unlike the timeline, the markers emit a whole chapter instead of a number. This is handy for analytics and for showing the selected chapter title.',
      },
      custom: {
        title: 'Custom colors and size',
        note: 'The class from <code>customClass</code> is applied to the host element, so the variables are set with regular styles — no <code>::ng-deep</code>.',
      },
    },
    code: {
      basic: `// player.component.ts
readonly chapters: ChapterInterface[] = [
  { id: 'intro', time: 0, title: 'Introduction' },
  { id: 'middle', time: 120, title: 'Middle' },
  { id: 'finale', time: 300, title: 'Finale' },
];

<!-- player.component.html -->
<div class="timeline-track">
  <ngx-timeline
    [currentTime]="video.time()"
    [duration]="video.duration()"
    (seek)="video.seek($event)"
  />

  <ngx-chapter-markers
    [chapters]="chapters"
    [duration]="video.duration()"
    [currentTime]="video.time()"
    (chapterSelect)="video.seek($event.time)"
  />
</div>

/* player.component.scss */
.timeline-track {
  position: relative;
}`,

      select: `// player.component.ts
onChapterSelect(chapter: ChapterInterface): void {
  this.selectedChapterId.set(chapter.id ?? null);
  this.video.seek(chapter.time);
}

<!-- player.component.html -->
<ngx-chapter-markers
  [chapters]="chapters"
  [duration]="video.duration()"
  [currentTime]="video.time()"
  (chapterSelect)="onChapterSelect($event)"
/>`,

      custom: `<!-- player.component.html -->
<ngx-chapter-markers
  customClass="my-chapters"
  [chapters]="chapters"
  [duration]="video.duration()"
  [currentTime]="video.time()"
  (chapterSelect)="video.seek($event.time)"
/>

/* player.component.scss — scoped styles, no ::ng-deep */
.my-chapters {
  --ngx-timeline-chapter-color: #34d399;
  --ngx-timeline-chapter-active-color: #6ee7b7;
  --ngx-timeline-chapter-size: 10px;
  --ngx-timeline-chapter-height: 18px;
  --ngx-timeline-chapter-hit-size: 28px;
}`,
    },
  },
};
