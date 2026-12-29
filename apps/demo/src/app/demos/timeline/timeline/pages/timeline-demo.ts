import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { TimelineComponent } from '@erridyum/ngx-video-timeline';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { TIMELINE_DEMO_COPY } from '../constants/timeline-demo-copy.constants';

/**
 * Демо для TimelineComponent.
 *
 * Показывает базовую полосу под видео, стилизацию через `customClass` и
 * обработку `scrubStart`/`scrubEnd`: на время перетаскивания видео ставится
 * на паузу, а после отпускания возобновляется, если играло.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-timeline-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    TimelineComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './timeline-demo.html',
  styleUrl: './timeline-demo.scss',
})
export class TimelineDemo {
  protected readonly video = inject(VideoService);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => TIMELINE_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly scrubbing = signal(false);

  private wasPlaying = false;

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  protected onScrubStart(): void {
    this.wasPlaying = this.video.isPlaying();
    this.scrubbing.set(true);
    this.video.pause();
  }

  protected onScrubEnd(): void {
    this.scrubbing.set(false);

    if (this.wasPlaying) {
      void this.video.play();
    }

    this.wasPlaying = false;
  }
}
