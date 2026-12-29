import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';

import {
  NGX_VIDEO_I18N,
  VideoDirective,
  VideoService,
  formatTime,
  type VideoError,
  type VideoState,
} from '@erridyum/ngx-video-core';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DocsLayoutComponent } from '../../../../docs/components/docs-layout/docs-layout';
import { DocsTabsComponent } from '../../../../docs/components/docs-tabs/docs-tabs';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { VIDEO_SERVICE_DEMO_COPY } from '../constants/video-service-demo-copy.constants';

/**
 * Демо для VideoService: сырой `<video>`, управляемый через сервис.
 *
 * Здесь нет ни одного компонента-«кирпича» — только сервис, директива
 * и нативные контролы браузера. Под примерами — блоки с готовым кодом.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-video-service-demo',
  imports: [
    AsyncPipe,
    CodeSnippetComponent,
    DocsLayoutComponent,
    DocsTabsComponent,
    VideoDirective,
  ],
  templateUrl: './video-service-demo.html',
  styleUrl: './video-service-demo.scss',
})
export class VideoServiceDemo {
  protected readonly localeService = inject(LocaleService);
  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);

  protected readonly formatTime = formatTime;

  protected readonly text = computed(
    () => VIDEO_SERVICE_DEMO_COPY[this.localeService.locale()],
  );

  protected readonly playLabel = computed(() =>
    this.video.isPlaying()
      ? this.videoI18n().controls.playButton.pause
      : this.videoI18n().controls.playButton.play,
  );

  protected readonly rates = [0.5, 1, 1.5, 2];

  protected readonly src =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

  /** Время: `мм:сс` плюс точное значение в секундах. */
  protected timeValue(seconds: number | null | undefined): string {
    if (seconds === null || seconds === undefined) {
      return '—';
    }

    const suffix = this.text().secondsSuffix;

    return `${formatTime(seconds)} (${seconds.toFixed(2)} ${suffix})`;
  }

  /** Состояние плеера с расшифровкой. */
  protected stateValue(state: VideoState | null): string {
    return state === null ? '—' : this.text().stateLabels[state];
  }

  /** Громкость: доля и проценты. */
  protected volumeValue(volume: number | null): string {
    if (volume === null) {
      return '—';
    }

    const suffix = this.text().percentSuffix;

    return `${volume.toFixed(2)} (${Math.round(volume * 100)}${suffix})`;
  }

  /** Прогресс просмотра в процентах. */
  protected progressValue(progress: number | null): string {
    return progress === null
      ? '—'
      : `${(progress * 100).toFixed(1)}${this.text().percentSuffix}`;
  }

  /** Скорость воспроизведения. */
  protected rateValue(rate: number | null): string {
    return rate === null ? '—' : `${rate}x`;
  }

  /** Булевы флаги. */
  protected yesNo(value: boolean | null): string {
    return value === null ? '—' : value ? this.text().yes : this.text().no;
  }

  /** Ошибка: код и текст из словаря. */
  protected errorValue(error: VideoError | null | undefined): string {
    return error
      ? `${error.code} — ${this.videoI18n().errors[error.code]}`
      : '—';
  }

  protected onSeek(event: Event): void {
    this.video.seek(Number((event.target as HTMLInputElement).value));
  }

  protected onVolume(event: Event): void {
    this.video.setVolume(Number((event.target as HTMLInputElement).value));
  }

  protected onRate(event: Event): void {
    this.video.setPlaybackRate(
      Number((event.target as HTMLSelectElement).value),
    );
  }
}
