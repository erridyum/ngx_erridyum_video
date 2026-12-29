import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import {
  TimelineComponent,
  TimelinePreviewComponent,
} from '@erridyum/ngx-video-timeline';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { TIMELINE_PREVIEW_DEMO_COPY } from '../constants/timeline-preview-demo-copy.constants';

/**
 * Демо для TimelinePreviewComponent.
 *
 * Показывает кадр под курсором через `previewTemplate` таймлайна и позволяет
 * полностью отключить превью: при `enabled = false` скрытое видео не создаётся
 * и не загружается.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-timeline-preview-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    TimelineComponent,
    TimelinePreviewComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './timeline-preview-demo.html',
  styleUrl: './timeline-preview-demo.scss',
})
export class TimelinePreviewDemo {
  protected readonly video = inject(VideoService);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => TIMELINE_PREVIEW_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly previewEnabled = signal(true);

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  protected togglePreview(): void {
    this.previewEnabled.update((enabled) => !enabled);
  }
}
