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
import { ScreenshotButtonComponent } from '@erridyum/ngx-video-capture';
import type {
  CaptureError,
  CaptureFrameType,
} from '@erridyum/ngx-video-capture';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { formatBytes } from '../../../../utils/format-bytes.util';
import {
  SCREENSHOT_BUTTON_DEMO_COPY,
  type ScreenshotButtonDemoCopy,
} from '../constants/screenshot-button-demo-copy.constants';
import type { CapturedFrameInfo } from '../interfaces/captured-frame-info.interface';
import type { ShotTheme } from '../interfaces/shot-theme.interface';
import type { ShotThemeId } from '../types/shot-theme-id.type';
import { buildDemoFileName } from '../utils/build-demo-file-name.util';

/**
 * Демо для ScreenshotButtonComponent.
 *
 * Видео с публичного CDN: воспроизведением управляет `VideoService`,
 * захват выполняет `CaptureService`, а кнопка только передаёт нативный элемент
 * и настройки, получает готовый `Blob` и скачивает файл. Предпросмотр и ручная
 * ссылка `download` показывают тот же `Blob`.
 */
@Component({
  selector: 'app-screenshot-button-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    ScreenshotButtonComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './screenshot-button-demo.html',
  styleUrl: './screenshot-button-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScreenshotButtonDemo {
  private readonly destroyRef = inject(DestroyRef);
  private readonly videoRef =
    viewChild<ElementRef<HTMLVideoElement>>('videoEl');
  private readonly objectUrls = new Set<string>();

  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);
  protected readonly localeService = inject(LocaleService);

  protected readonly text = computed<ScreenshotButtonDemoCopy>(
    () => SCREENSHOT_BUTTON_DEMO_COPY[this.localeService.locale()],
  );

  /** Публичное видео с CORS-заголовками: иначе canvas станет «грязным». */
  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Нативный элемент: пока `viewChild` не готов, кнопке уходит `null`. */
  protected readonly videoElement = computed(
    () => this.videoRef()?.nativeElement ?? null,
  );

  protected readonly frameType = signal<CaptureFrameType>('image/png');
  protected readonly autoDownload = signal(true);
  protected readonly fileName = signal('screenshot');
  protected readonly shotTheme = signal<ShotThemeId>('default');

  /** Пресеты оформления: класс вешается на хост через `customClass`. */
  protected readonly shotThemes = computed<readonly ShotTheme[]>(() => {
    const labels = this.text().themes;

    return [
      { id: 'default', label: labels.default, className: '' },
      {
        id: 'emerald',
        label: labels.emerald,
        className: 'player__shot--emerald',
      },
      {
        id: 'compact',
        label: labels.compact,
        className: 'player__shot--compact',
      },
    ];
  });

  /** Базовый класс позиции и класс выбранного пресета — оба на хосте. */
  protected readonly shotCustomClass = computed(() => {
    const theme = this.shotThemes().find(
      (item) => item.id === this.shotTheme(),
    );

    return ['player__shot', theme?.className].filter(Boolean).join(' ');
  });

  protected readonly previewUrl = signal<string | null>(null);
  protected readonly frameInfo = signal<CapturedFrameInfo | null>(null);
  protected readonly error = signal<CaptureError | null>(null);

  protected readonly playLabel = computed(() =>
    this.video.state() === 'playing' || this.video.state() === 'buffering'
      ? this.videoI18n().controls.playButton.pause
      : this.videoI18n().controls.playButton.play,
  );

  protected readonly stateLabel = computed(() => {
    if (this.error()) {
      return this.text().states.error;
    }

    return this.frameInfo()
      ? this.text().states.captured
      : this.text().states.waiting;
  });

  protected readonly mimeLabel = computed(
    () => this.frameInfo()?.mimeType ?? '—',
  );

  protected readonly sizeLabel = computed(() => {
    const info = this.frameInfo();

    return info ? formatBytes(info.size, this.localeService.locale()) : '—';
  });

  protected readonly fileNameLabel = computed(
    () => this.frameInfo()?.fileName ?? '—',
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

  protected setFrameType(type: CaptureFrameType): void {
    this.frameType.set(type);
  }

  protected setShotTheme(id: ShotThemeId): void {
    this.shotTheme.set(id);
  }

  protected onAutoDownloadChange(event: Event): void {
    this.autoDownload.set((event.target as HTMLInputElement).checked);
  }

  protected onFileNameInput(event: Event): void {
    this.fileName.set((event.target as HTMLInputElement).value);
  }

  /** Кнопка отдала готовый `Blob`: показываем его и освобождаем прошлый URL. */
  protected onCapture(blob: Blob): void {
    const previous = this.previewUrl();
    const url = URL.createObjectURL(blob);

    this.objectUrls.add(url);
    this.previewUrl.set(url);

    if (previous) {
      URL.revokeObjectURL(previous);
      this.objectUrls.delete(previous);
    }

    this.error.set(null);
    this.frameInfo.set({
      mimeType: blob.type || this.frameType(),
      size: blob.size,
      fileName: buildDemoFileName(this.fileName(), this.frameType()),
    });
  }

  protected onError(error: CaptureError): void {
    this.error.set(error);
  }
}
