import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import type { WritableSignal } from '@angular/core';

import {
  NGX_VIDEO_I18N,
  VideoDirective,
  VideoService,
} from '@erridyum/ngx-video-core';
import { CaptureService } from '@erridyum/ngx-video-capture';
import type {
  CaptureError,
  CaptureErrorCode,
  CaptureFrameOptions,
  ClipRecording,
  ClipRecordingState,
} from '@erridyum/ngx-video-capture';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { formatBytes } from '../../../../utils/format-bytes.util';
import {
  CAPTURE_SERVICE_DEMO_COPY,
  type CaptureServiceDemoCopy,
} from '../constants/capture-service-demo-copy.constants';
import { isCaptureError } from '../utils/is-capture-error.util';

/**
 * Демо для CaptureService.
 *
 * Видео с публичного CDN, три способа захвата и предпросмотры
 * результатов. Воспроизведением управляет `VideoService` — сервис захвата
 * только получает нативный элемент и возвращает `Blob` или объект записи.
 * Скачивание инициирует демо ссылками `download`.
 */
@Component({
  selector: 'app-capture-service-demo',
  imports: [CodeSnippetComponent, DemoShellComponent, VideoDirective],
  providers: [VideoService],
  templateUrl: './capture-service-demo.html',
  styleUrl: './capture-service-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaptureServiceDemo {
  private readonly capture = inject(CaptureService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly videoElement =
    viewChild.required<ElementRef<HTMLVideoElement>>('videoEl');
  private readonly objectUrls = new Set<string>();

  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);
  protected readonly localeService = inject(LocaleService);

  protected readonly text = computed<CaptureServiceDemoCopy>(
    () => CAPTURE_SERVICE_DEMO_COPY[this.localeService.locale()],
  );

  /** Публичное видео с CORS-заголовками: иначе canvas станет «грязным». */
  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  protected readonly frameUrl = signal<string | null>(null);
  protected readonly frameName = signal('frame.png');
  protected readonly gifUrl = signal<string | null>(null);
  protected readonly clipUrl = signal<string | null>(null);
  protected readonly clipName = signal('clip.webm');
  protected readonly recording = signal<ClipRecording | null>(null);
  protected readonly error = signal<CaptureError | null>(null);

  private readonly frameResult = signal<{
    readonly label: string;
    readonly mimeType: string;
    readonly size: number;
  } | null>(null);
  private readonly gifResult = signal<{
    readonly mimeType: string;
    readonly size: number;
  } | null>(null);
  private readonly clipResult = signal<{
    readonly mimeType: string;
    readonly size: number;
  } | null>(null);

  protected readonly frameInfo = computed<string | null>(() => {
    const result = this.frameResult();

    return result
      ? `${result.label} · ${result.mimeType} · ${formatBytes(
          result.size,
          this.localeService.locale(),
        )}`
      : null;
  });

  protected readonly gifInfo = computed<string | null>(() => {
    const result = this.gifResult();

    return result
      ? `GIF · ${result.mimeType} · ${formatBytes(
          result.size,
          this.localeService.locale(),
        )}`
      : null;
  });

  protected readonly clipInfo = computed<string | null>(() => {
    const result = this.clipResult();

    return result
      ? `${result.mimeType || 'video'} · ${formatBytes(
          result.size,
          this.localeService.locale(),
        )}`
      : null;
  });

  /** Идёт запись GIF: кнопка блокируется на время снятия кадров. */
  protected readonly busy = signal(false);

  protected readonly recordingState = computed<ClipRecordingState | null>(
    () => this.recording()?.state() ?? null,
  );

  protected readonly playLabel = computed(() =>
    this.video.state() === 'playing' || this.video.state() === 'buffering'
      ? this.videoI18n().controls.playButton.pause
      : this.videoI18n().controls.playButton.play,
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      for (const url of this.objectUrls) {
        URL.revokeObjectURL(url);
      }

      this.objectUrls.clear();
    });
  }

  protected togglePlay(): void {
    this.video.toggle();
  }

  protected capturePng(): void {
    void this.captureFrame({ type: 'image/png' }, 'PNG', 'frame.png');
  }

  protected captureJpeg(): void {
    void this.captureFrame(
      { type: 'image/jpeg', quality: 0.9 },
      'JPEG',
      'frame.jpg',
    );
  }

  protected startRecording(): void {
    this.error.set(null);

    try {
      const recording = this.capture.recordClip(
        this.videoElement().nativeElement,
        { videoBitsPerSecond: 2_500_000 },
      );

      this.recording.set(recording);
    } catch (error) {
      this.setError(error, 'recording-failed');
    }
  }

  protected async stopRecording(): Promise<void> {
    const recording = this.recording();

    if (!recording) {
      return;
    }

    try {
      const blob = await recording.stop();

      this.replaceUrl(this.clipUrl, blob);
      this.clipName.set(blob.type.includes('mp4') ? 'clip.mp4' : 'clip.webm');
      this.clipResult.set({ mimeType: blob.type, size: blob.size });
    } catch (error) {
      this.setError(error, 'recording-failed');
    }
  }

  protected async captureGif(): Promise<void> {
    this.error.set(null);
    this.busy.set(true);

    try {
      const blob = await this.capture.captureGif(
        this.videoElement().nativeElement,
        { fps: 10, duration: 2000, width: 320 },
      );

      this.replaceUrl(this.gifUrl, blob);
      this.gifResult.set({ mimeType: blob.type, size: blob.size });
    } catch (error) {
      this.setError(error, 'gif-failed');
    } finally {
      this.busy.set(false);
    }
  }

  private async captureFrame(
    options: CaptureFrameOptions,
    label: string,
    fileName: string,
  ): Promise<void> {
    this.error.set(null);

    try {
      const blob = await this.capture.captureFrame(
        this.videoElement().nativeElement,
        options,
      );

      this.frameName.set(fileName);
      this.replaceUrl(this.frameUrl, blob);
      this.frameResult.set({ label, mimeType: blob.type, size: blob.size });
    } catch (error) {
      this.setError(error, 'canvas-failed');
    }
  }

  /** Показывает ошибку сервиса; посторонние значения оборачивает сам. */
  private setError(error: unknown, fallbackCode: CaptureErrorCode): void {
    this.error.set(
      isCaptureError(error) ? error : { code: fallbackCode, cause: error },
    );
  }

  /** Заменяет object URL предпросмотра и освобождает прежний. */
  private replaceUrl(target: WritableSignal<string | null>, blob: Blob): void {
    const previous = target();
    const url = URL.createObjectURL(blob);

    this.objectUrls.add(url);
    target.set(url);

    if (previous) {
      URL.revokeObjectURL(previous);
      this.objectUrls.delete(previous);
    }
  }
}
