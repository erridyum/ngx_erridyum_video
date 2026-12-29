import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { TimeDisplayComponent } from '@erridyum/ngx-video-controls';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { TIME_DISPLAY_DEMO_COPY } from '../constants/time-display-demo-copy.constants';

/**
 * Демо для TimeDisplayComponent.
 *
 * Три сценария: вывод времени из `VideoService`, стилизация через
 * `customClass` и статичный пример с часами, чтобы показать формат `ч:мм:сс`.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-time-display-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    TimeDisplayComponent,
    VideoDirective,
  ],
  templateUrl: './time-display-demo.html',
  styleUrl: './time-display-demo.scss',
})
export class TimeDisplayDemo {
  private readonly localeService = inject(LocaleService);
  protected readonly video = inject(VideoService);

  protected readonly text = computed(
    () => TIME_DISPLAY_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Статичные значения длиннее часа: `formatTime` покажет `ч:мм:сс`. */
  protected readonly longCurrent = 3725;
  protected readonly longDuration = 7325;
}
