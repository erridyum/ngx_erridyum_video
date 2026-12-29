import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  NGX_VIDEO_I18N,
  VideoDirective,
  VideoService,
} from '@erridyum/ngx-video-core';
import { SubtitleRendererComponent } from '@erridyum/ngx-video-extras';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { SUBTITLE_RENDERER_DEMO_COPY } from '../constants/subtitle-renderer-demo-copy.constants';

/**
 * Демо для SubtitleRendererComponent.
 *
 * Один плеер: компонент получает статическую VTT-строку и
 * `video.time()`, а переключатели управляют `enabled` и `customClass`.
 * Три блока «Код примера» показывают разметку, загрузку VTT родителем и
 * стилизацию через CSS-переменные.
 */
@Component({
  selector: 'app-subtitle-renderer-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    SubtitleRendererComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './subtitle-renderer-demo.html',
  styleUrl: './subtitle-renderer-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubtitleRendererDemo {
  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => SUBTITLE_RENDERER_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src = 'https://media.w3.org/2010/05/sintel/trailer.mp4';

  protected readonly subtitlesEnabled = signal(true);
  protected readonly largeText = signal(false);
  protected readonly customStyle = signal(false);

  protected readonly subtitleClass = computed(() =>
    [
      this.largeText() ? 'demo-subtitle--large' : '',
      this.customStyle() ? 'demo-subtitle--custom' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  protected readonly isPlaying = computed(() => {
    const state = this.video.state();
    return state === 'playing' || state === 'buffering';
  });

  protected readonly playLabel = computed(() =>
    this.isPlaying()
      ? this.videoI18n().controls.playButton.pause
      : this.videoI18n().controls.playButton.play,
  );

  protected togglePlay(): void {
    this.video.toggle();
  }

  protected toggleSubtitles(): void {
    this.subtitlesEnabled.update((value) => !value);
  }

  protected toggleLargeText(): void {
    this.largeText.update((value) => !value);
  }

  protected toggleCustomStyle(): void {
    this.customStyle.update((value) => !value);
  }
}
