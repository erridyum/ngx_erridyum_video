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

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Локальная ошибка: демонстрирует Input `error`, не трогая состояние core. */
  protected readonly demoError = signal<VideoError | null>(null);

  protected readonly useCustomClass = signal(false);

  protected readonly errorClass = computed(() =>
    this.useCustomClass() ? 'demo-error' : '',
  );

  protected readonly useCases = [
    'Показать сообщение, если видео не загрузилось или не запустилось.',
  ];

  /** Рецепты для блоков «Код примера». */
  protected readonly code = {
    basic: `// player.component.ts
readonly video = inject(VideoService);

<!-- player.component.html -->
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-error-display
    [error]="video.error()"
    (retry)="onRetry()"
  />
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}`,

    retry: `// player.component.ts
readonly video = inject(VideoService);
readonly demoError = signal<VideoError | null>(null);

protected onRetry(): void {
  this.demoError.set(null);
  void this.video.play();
}

<!-- player.component.html -->
<ngx-error-display
  [error]="demoError()"
  (retry)="onRetry()"
/>`,

    custom: `<!-- player.component.html -->
<ngx-error-display
  customClass="my-error"
  [error]="demoError()"
  (retry)="onRetry()"
/>

/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-error {
  --ngx-error-bg: #7f1d1d;
  --ngx-error-color: #fef2f2;
  --ngx-error-border-radius: 16px;
  --ngx-error-button-bg: #fecaca;
  --ngx-error-button-hover-bg: #fca5a5;
  --ngx-error-button-color: #7f1d1d;
  --ngx-error-focus-color: #fca5a5;
}`,
  } as const;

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
