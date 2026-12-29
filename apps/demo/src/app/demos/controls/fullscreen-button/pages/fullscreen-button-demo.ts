import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { FullscreenButtonComponent } from '@erridyum/ngx-video-controls';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { FULLSCREEN_BUTTON_DEMO_COPY } from '../constants/fullscreen-button-demo-copy.constants';

/**
 * Демо для FullscreenButtonComponent.
 *
 * Три сценария: кнопка на плеере, стилизация через `customClass` и своя иконка
 * через `ng-template`. Состояние приходит из `VideoService`, а Fullscreen API
 * вызывает родитель по Output `toggle`.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-fullscreen-button-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    FullscreenButtonComponent,
    VideoDirective,
  ],
  templateUrl: './fullscreen-button-demo.html',
  styleUrl: './fullscreen-button-demo.scss',
})
export class FullscreenButtonDemo {
  private readonly localeService = inject(LocaleService);
  protected readonly video = inject(VideoService);

  protected readonly text = computed(
    () => FULLSCREEN_BUTTON_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
}
