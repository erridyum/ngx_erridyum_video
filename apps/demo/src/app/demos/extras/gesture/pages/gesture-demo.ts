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
import { GestureDirective } from '@erridyum/ngx-video-extras';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { GESTURE_DEMO_COPY } from '../constants/gesture-demo-copy.constants';

/**
 * Демо для GestureDirective.
 *
 * Плеер и три блока «Код примера»: базовая разметка с `touch-action`,
 * обработчики через `VideoService` и настройка шагов/`enabled`. Контейнер
 * принимает и мышь, и touch: директива работает на Pointer Events.
 */
@Component({
  selector: 'app-gesture-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    GestureDirective,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './gesture-demo.html',
  styleUrl: './gesture-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GestureDemo {
  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => GESTURE_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src = 'https://media.w3.org/2010/05/sintel/trailer.mp4';

  /** Включена ли обработка жестов. */
  protected readonly gesturesEnabled = signal(true);

  /** Яркость, которую демо применяет к видео по `brightnessChange`. */
  protected readonly brightness = signal(1);

  protected readonly volumePercent = computed(
    () => `${Math.round(this.video.volume() * 100)}%`,
  );

  protected readonly brightnessPercent = computed(
    () => `${Math.round(this.brightness() * 100)}%`,
  );

  protected readonly brightnessFilter = computed(
    () => `brightness(${this.brightness()})`,
  );

  protected readonly playLabel = computed(() =>
    this.video.state() === 'playing' || this.video.state() === 'buffering'
      ? this.videoI18n().controls.playButton.pause
      : this.videoI18n().controls.playButton.play,
  );

  protected onSeek(delta: number): void {
    this.video.seekBy(delta);
  }

  protected onVolumeChange(delta: number): void {
    this.video.setVolume(this.video.volume() + delta);
  }

  protected onBrightnessChange(delta: number): void {
    const next = Math.min(1, Math.max(0.2, this.brightness() + delta));
    this.brightness.set(next);
  }

  protected toggleGestures(): void {
    this.gesturesEnabled.update((value) => !value);
  }
}
