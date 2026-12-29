import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  VideoDirective,
  VideoService,
  type VideoState,
} from '@erridyum/ngx-video-core';
import { BufferingIndicatorComponent } from '@erridyum/ngx-video-controls';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { BUFFERING_INDICATOR_DEMO_COPY } from '../constants/buffering-indicator-demo-copy.constants';

/**
 * Демо для BufferingIndicatorComponent.
 *
 * Четыре сценария: индикатор поверх видео, ручное переключение состояния
 * (включая задержку появления), стилизация через `customClass` и собственный
 * индикатор через `indicatorTemplate` со своими `@keyframes`.
 *
 * Компонент не решает, когда включать буферизацию: состояние приходит снаружи.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-buffering-indicator-demo',
  imports: [
    BufferingIndicatorComponent,
    CodeSnippetComponent,
    DemoShellComponent,
    VideoDirective,
  ],
  templateUrl: './buffering-indicator-demo.html',
  styleUrl: './buffering-indicator-demo.scss',
})
export class BufferingIndicatorDemo {
  private readonly localeService = inject(LocaleService);
  protected readonly video = inject(VideoService);

  protected readonly text = computed(
    () => BUFFERING_INDICATOR_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Состояние для ручной демонстрации: его задаёт родитель, не индикатор. */
  protected readonly demoState = signal<VideoState>('buffering');

  /** Для статичного примера стилизации индикатор всегда в состоянии buffering. */
  protected readonly bufferingState: VideoState = 'buffering';

  protected setDemoState(state: VideoState): void {
    this.demoState.set(state);
  }
}
