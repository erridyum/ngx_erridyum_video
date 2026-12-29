import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import type { VideoError } from '@erridyum/ngx-video-core';
import { ErrorDisplayComponent } from '@erridyum/ngx-video-extras';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { ERROR_DISPLAY_DEMO_COPY } from '../constants/error-display-demo-copy.constants';

/**
 * Демо для ErrorDisplayComponent.
 *
 * Плеер и три блока «Код примера»: базовая разметка, обработка `retry`
 * и стилизация через `customClass` + CSS-переменные. Ошибка симулируется
 * сигналом, а не реальным сетевым сбоем, чтобы сценарий можно было повторить.
 */
@Component({
  selector: 'app-error-display-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    ErrorDisplayComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './error-display-demo.html',
  styleUrl: './error-display-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorDisplayDemo {
  protected readonly video = inject(VideoService);
  private readonly localeService = inject(LocaleService);

  protected readonly text = computed(
    () => ERROR_DISPLAY_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Локальная ошибка: демонстрирует Input `error`, не трогая состояние core. */
  protected readonly demoError = signal<VideoError | null>(null);

  protected readonly useCustomClass = signal(false);

  protected readonly errorClass = computed(() =>
    this.useCustomClass() ? 'demo-error' : '',
  );

  protected showError(): void {
    this.demoError.set({ code: 'network' });
  }

  protected onRetry(): void {
    this.demoError.set(null);
    void this.video.play();
  }

  protected toggleCustomClass(): void {
    this.useCustomClass.update((value) => !value);
  }
}
