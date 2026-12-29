import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import {
  KeyboardShortcutsDirective,
  SpeedControlComponent,
} from '@erridyum/ngx-video-extras';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { KEYBOARD_SHORTCUTS_DEMO_COPY } from '../constants/keyboard-shortcuts-demo-copy.constants';

/**
 * Демо для KeyboardShortcutsDirective.
 *
 * Плеер и три блока «Код примера»: базовая разметка, обработчики через
 * `VideoService` и настройка шагов/`enabled`. Контейнер получает фокус по клику
 * или Tab, а директива только переводит клавиши в Outputs.
 */
@Component({
  selector: 'app-keyboard-shortcuts-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    KeyboardShortcutsDirective,
    SpeedControlComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './keyboard-shortcuts-demo.html',
  styleUrl: './keyboard-shortcuts-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyboardShortcutsDemo {
  protected readonly video = inject(VideoService);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => KEYBOARD_SHORTCUTS_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src = 'https://media.w3.org/2010/05/sintel/trailer.mp4';

  private readonly videoElement =
    viewChild<ElementRef<HTMLVideoElement>>('videoEl');

  constructor() {
    /*
     * В полноэкранном режиме фокус уходит на body и host-listener контейнера
     * перестаёт получать клавиши. Возвращаем фокус на видео (tabindex="-1"),
     * чтобы F продолжала закрывать полноэкранный режим.
     */
    effect(() => {
      if (this.video.fullscreen()) {
        this.videoElement()?.nativeElement.focus();
      }
    });
  }

  /** Включена ли обработка клавиш. */
  protected readonly shortcutsEnabled = signal(true);

  /** Большой шаг перемотки и громкости. */
  protected readonly largeSteps = signal(false);

  protected readonly seekStep = computed(() => (this.largeSteps() ? 15 : 5));

  protected readonly volumeStep = computed(() =>
    this.largeSteps() ? 0.25 : 0.1,
  );

  protected readonly volumePercent = computed(
    () => `${Math.round(this.video.volume() * 100)}%`,
  );

  protected onSeekBy(delta: number): void {
    this.video.seekBy(delta);
  }

  protected onVolumeChange(delta: number): void {
    this.video.setVolume(this.video.volume() + delta);
  }

  protected toggleShortcuts(): void {
    this.shortcutsEnabled.update((value) => !value);
  }

  protected toggleLargeSteps(): void {
    this.largeSteps.update((value) => !value);
  }
}
