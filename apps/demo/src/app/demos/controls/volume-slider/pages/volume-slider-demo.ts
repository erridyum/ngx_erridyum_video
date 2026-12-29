import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { VolumeSliderComponent } from '@erridyum/ngx-video-controls';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { VOLUME_SLIDER_DEMO_COPY } from '../constants/volume-slider-demo-copy.constants';

/**
 * Демо для VolumeSliderComponent.
 *
 * Один `<video>` и три слайдера: базовый, стилизованный через `customClass`
 * и вертикальный. Все привязаны к одному `VideoService`, поэтому изменение
 * громкости сразу видно во всех примерах.
 *
 * Mute слайдер не трогает: в базовом примере его переключает отдельная
 * нативная кнопка, а уровень громкости остаётся прежним.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-volume-slider-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    VideoDirective,
    VolumeSliderComponent,
  ],
  templateUrl: './volume-slider-demo.html',
  styleUrl: './volume-slider-demo.scss',
})
export class VolumeSliderDemo {
  private readonly localeService = inject(LocaleService);
  protected readonly video = inject(VideoService);

  protected readonly text = computed(
    () => VOLUME_SLIDER_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Громкость в процентах для подписи рядом со слайдером. */
  protected volumePercent(volume: number): string {
    return `${Math.round(volume * 100)} %`;
  }
}
