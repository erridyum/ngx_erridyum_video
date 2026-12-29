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
import { SpeedControlComponent } from '@erridyum/ngx-video-extras';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { SPEED_CONTROL_DEMO_COPY } from '../constants/speed-control-demo-copy.constants';
import {
  CUSTOM_RATES,
  DEFAULT_RATES,
} from '../constants/speed-control-demo.constants';

/**
 * Демо для SpeedControlComponent.
 *
 * Один плеер и три блока «Код примера»: базовая разметка, применение
 * скорости через `VideoService` и стилизация через `customClass` +
 * CSS-переменные. Переключатель `rates` показывает, что текущая скорость
 * добавляется в конец списка, если её нет среди доступных.
 */
@Component({
  selector: 'app-speed-control-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    SpeedControlComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './speed-control-demo.html',
  styleUrl: './speed-control-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedControlDemo {
  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => SPEED_CONTROL_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  protected readonly useCustomRates = signal(false);
  protected readonly useCustomClass = signal(false);

  protected readonly rates = computed<readonly number[]>(() =>
    this.useCustomRates() ? CUSTOM_RATES : DEFAULT_RATES,
  );

  protected readonly speedClass = computed(() =>
    this.useCustomClass() ? 'demo-speed' : '',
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

  protected onRateChange(rate: number): void {
    this.video.setPlaybackRate(rate);
  }

  protected togglePlay(): void {
    this.video.toggle();
  }

  protected toggleCustomRates(): void {
    this.useCustomRates.update((value) => !value);
  }

  protected toggleCustomClass(): void {
    this.useCustomClass.update((value) => !value);
  }
}
