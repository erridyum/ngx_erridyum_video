import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import {
  ChapterMarkersComponent,
  TimelineComponent,
  type ChapterInterface,
} from '@erridyum/ngx-video-timeline';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { CHAPTER_MARKERS_DEMO_COPY } from '../constants/chapter-markers-demo-copy.constants';

/**
 * Демо для ChapterMarkersComponent.
 *
 * Маркеры лежат поверх таймлайна, подсвечивают активную главу и отдают
 * `chapterSelect` с полным объектом главы. Перемотку применяет родитель.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-chapter-markers-demo',
  imports: [
    ChapterMarkersComponent,
    CodeSnippetComponent,
    DemoShellComponent,
    TimelineComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './chapter-markers-demo.html',
  styleUrl: './chapter-markers-demo.scss',
})
export class ChapterMarkersDemo {
  protected readonly video = inject(VideoService);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => CHAPTER_MARKERS_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly selectedChapterId = signal<string | null>(null);

  protected readonly selectedChapterTitle = computed(() => {
    const chapter = this.text().chapters.find(
      (item) => item.id === this.selectedChapterId(),
    );
    return chapter?.title ?? null;
  });

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  protected onChapterSelect(chapter: ChapterInterface): void {
    this.selectedChapterId.set(chapter.id ?? null);
    this.video.seek(chapter.time);
  }
}
