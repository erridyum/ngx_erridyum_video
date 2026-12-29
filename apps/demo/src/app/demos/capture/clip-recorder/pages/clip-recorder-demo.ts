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

import {
  NGX_VIDEO_I18N,
  VideoDirective,
  VideoService,
} from '@erridyum/ngx-video-core';
import { ClipRecorderComponent } from '@erridyum/ngx-video-capture';
import type { CaptureError } from '@erridyum/ngx-video-capture';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { formatBytes } from '../../../../utils/format-bytes.util';
import {
  CLIP_RECORDER_DEMO_COPY,
  type ClipRecorderDemoCopy,
} from '../constants/clip-recorder-demo-copy.constants';
import { MAX_DURATIONS } from '../constants/clip-recorder-demo.constants';
import type { RecordedClipInfo } from '../interfaces/recorded-clip-info.interface';
import { formatDuration } from '../utils/format-duration.util';

/**
 * Демо для ClipRecorderComponent.
 *
 * Видео с публичного CDN: запись выполняет `CaptureService.recordClip()`,
 * компонент владеет `ClipRecording` и отдаёт готовый `Blob`, а воспроизведением
 * управляет `VideoService`. Предпросмотр и скачивание — задача демо, не
 * компонента. Object URL освобождаются в `DestroyRef`.
 */
@Component({
  selector: 'app-clip-recorder-demo',
  imports: [
    ClipRecorderComponent,
    CodeSnippetComponent,
    DemoShellComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './clip-recorder-demo.html',
  styleUrl: './clip-recorder-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClipRecorderDemo {
  private readonly destroyRef = inject(DestroyRef);
  private readonly videoRef =
    viewChild<ElementRef<HTMLVideoElement>>('videoEl');
  private readonly objectUrls = new Set<string>();

  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);
  protected readonly localeService = inject(LocaleService);

  protected readonly text = computed<ClipRecorderDemoCopy>(
    () => CLIP_RECORDER_DEMO_COPY[this.localeService.locale()],
  );

  /** Публичное видео с CORS-заголовками: иначе запись может быть недоступна. */
  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Нативный элемент: пока `viewChild` не готов, компоненту уходит `null`. */
  protected readonly videoElement = computed(
    () => this.videoRef()?.nativeElement ?? null,
  );

  protected readonly maxDurations = MAX_DURATIONS;
  protected readonly maxDuration = signal<number>(10);

  protected readonly recording = signal(false);
  protected readonly clipUrl = signal<string | null>(null);
  protected readonly clip = signal<RecordedClipInfo | null>(null);
  protected readonly error = signal<CaptureError | null>(null);

  private startedAt = 0;

  protected readonly playLabel = computed(() =>
    this.video.state() === 'playing' || this.video.state() === 'buffering'
      ? this.videoI18n().controls.playButton.pause
      : this.videoI18n().controls.playButton.play,
  );

  protected readonly stateLabel = computed(() => {
    if (this.error()) {
      return this.text().states.error;
    }

    if (this.recording()) {
      return this.text().states.recording;
    }

    return this.clip() ? this.text().states.ready : this.text().states.waiting;
  });

  protected readonly mimeLabel = computed(() => this.clip()?.mimeType ?? '—');

  protected readonly sizeLabel = computed(() => {
    const info = this.clip();

    return info ? formatBytes(info.size, this.localeService.locale()) : '—';
  });

  protected readonly durationLabel = computed(() => {
    const info = this.clip();

    return info ? formatDuration(info.durationMs) : '—';
  });

  protected readonly fileNameLabel = computed(
    () => this.clip()?.fileName ?? '—',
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

  protected setMaxDuration(duration: number): void {
    this.maxDuration.set(duration);
  }

  protected onRecordStart(): void {
    this.error.set(null);
    this.recording.set(true);
    this.startedAt = Date.now();
  }

  /** Компонент отдал готовый `Blob`: показываем его и освобождаем прошлый URL. */
  protected onRecordStop(blob: Blob): void {
    const previous = this.clipUrl();
    const url = URL.createObjectURL(blob);

    this.objectUrls.add(url);
    this.recording.set(false);
    this.clipUrl.set(url);
    this.clip.set({
      mimeType: blob.type || 'video/webm',
      size: blob.size,
      durationMs: Math.max(0, Date.now() - this.startedAt),
      fileName: blob.type.includes('mp4') ? 'clip.mp4' : 'clip.webm',
    });
    this.error.set(null);

    if (previous) {
      URL.revokeObjectURL(previous);
      this.objectUrls.delete(previous);
    }
  }

  protected onError(error: CaptureError): void {
    this.recording.set(false);
    this.error.set(error);
  }
}
