import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { PlayButtonComponent } from '@erridyum/ngx-video-controls';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { PLAY_BUTTON_DEMO_COPY } from '../constants/play-button-demo-copy.constants';
import { PlayerLayoutDemo } from '../components/player-layout-demo';

/**
 * Демо для PlayButtonComponent.
 *
 * Пять сценариев: стандартная кнопка, переопределение CSS-переменных через
 * `customClass`, собственная иконка через `ng-template` и две раскладки на
 * плеере — по центру видео и в нижней панели контролов.
 *
 * У каждого примера есть блок «Код примера» с готовым HTML и SCSS.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-play-button-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    PlayButtonComponent,
    PlayerLayoutDemo,
    VideoDirective,
  ],
  templateUrl: './play-button-demo.html',
  styleUrl: './play-button-demo.scss',
})
export class PlayButtonDemo {
  private readonly localeService = inject(LocaleService);
  protected readonly video = inject(VideoService);

  protected readonly text = computed(
    () => PLAY_BUTTON_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
}
