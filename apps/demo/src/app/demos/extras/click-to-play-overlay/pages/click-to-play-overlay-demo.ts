import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { ClickToPlayOverlayComponent } from '@erridyum/ngx-video-extras';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { CLICK_TO_PLAY_OVERLAY_DEMO_COPY } from '../constants/click-to-play-overlay-demo-copy.constants';

/**
 * Демо для ClickToPlayOverlayComponent.
 *
 * Один плеер и три блока «Код примера»: базовая разметка, своя иконка
 * через `iconTemplate` и стилизация через `customClass` + CSS-переменные.
 * Переключатели над плеером включают свою иконку и класс, чтобы оба сценария
 * можно было проверить на одном видео.
 */
@Component({
  selector: 'app-click-to-play-overlay-demo',
  imports: [
    ClickToPlayOverlayComponent,
    CodeSnippetComponent,
    DemoShellComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './click-to-play-overlay-demo.html',
  styleUrl: './click-to-play-overlay-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClickToPlayOverlayDemo {
  protected readonly video = inject(VideoService);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => CLICK_TO_PLAY_OVERLAY_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  protected readonly useCustomIcon = signal(false);
  protected readonly useCustomClass = signal(false);

  protected readonly overlayClass = computed(() =>
    this.useCustomClass() ? 'demo-overlay' : '',
  );

  protected onVideoClick(): void {
    const state = this.video.state();

    if (state === 'playing' || state === 'buffering') {
      this.video.pause();
    }
  }

  protected toggleCustomIcon(): void {
    this.useCustomIcon.update((value) => !value);
  }

  protected toggleCustomClass(): void {
    this.useCustomClass.update((value) => !value);
  }
}
