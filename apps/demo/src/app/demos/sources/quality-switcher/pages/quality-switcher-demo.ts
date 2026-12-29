import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import type { QualityInterface, VideoError } from '@erridyum/ngx-video-core';
import {
  NGX_VIDEO_I18N,
  VideoDirective,
  VideoService,
} from '@erridyum/ngx-video-core';
import {
  HlsSourceDirective,
  QualitySwitcherComponent,
} from '@erridyum/ngx-video-sources';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import { isVideoError } from '../../../../utils/is-video-error.util';
import { QUALITY_SWITCHER_DEMO_COPY } from '../constants/quality-switcher-demo-copy.constants';
import type { QualityThemeId } from '../types/quality-theme-id.type';

/**
 * Демо для QualitySwitcherComponent.
 *
 * HLS-плеер: директива доставляет поток и отдаёт уровни, компонент
 * показывает выпадающий список и эмитит `id` выбора. Применяет качество директива через
 * Input `level`, а фактический уровень приходит из её `levelChange`.
 */
@Component({
  selector: 'app-quality-switcher-demo',
  imports: [
    CodeSnippetComponent,
    DemoShellComponent,
    HlsSourceDirective,
    QualitySwitcherComponent,
    VideoDirective,
  ],
  providers: [VideoService],
  templateUrl: './quality-switcher-demo.html',
  styleUrl: './quality-switcher-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QualitySwitcherDemo {
  private readonly localeService = inject(LocaleService);
  protected readonly video = inject(VideoService);
  protected readonly videoI18n = inject(NGX_VIDEO_I18N);

  protected readonly text = computed(
    () => QUALITY_SWITCHER_DEMO_COPY[this.localeService.locale()],
  );

  /** Публичный HLS-манифест с несколькими уровнями качества. */
  protected readonly src = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

  /** Уровни, которые директива отдала после `MANIFEST_PARSED`. */
  protected readonly levels = signal<readonly QualityInterface[]>([]);

  /** `id` для компонента и Input `level` директивы; `null` — Auto. */
  protected readonly level = signal<string | null>(null);

  /** Фактический уровень из `levelChange` директивы — для подписи. */
  protected readonly currentLevel = signal<QualityInterface | null>(null);

  /** Последняя ошибка директивы. */
  protected readonly error = signal<VideoError | null>(null);

  protected readonly enabled = signal(true);

  protected readonly autoplay = signal(false);

  protected readonly playLabel = computed(() =>
    this.video.state() === 'playing' || this.video.state() === 'buffering'
      ? this.videoI18n().controls.playButton.pause
      : this.videoI18n().controls.playButton.play,
  );

  protected readonly currentLevelLabel = computed(
    () =>
      this.currentLevel()?.label ??
      this.videoI18n().sources.qualitySwitcher.auto,
  );

  /** Выбранная тема оформления: меняет только CSS-переменные через класс. */
  protected readonly theme = signal<QualityThemeId>('emerald');

  /** Готовые темы: подпись берётся из копирайта, классы уходят в `customClass`. */
  protected readonly themes = [
    { id: 'default', className: '' },
    { id: 'emerald', className: 'demo-quality' },
    {
      id: 'compact',
      className: 'demo-quality demo-quality--compact',
    },
    {
      id: 'light',
      className: 'demo-quality demo-quality--light',
    },
  ] as const;

  /** Классы для выпадающего списка и предпросмотра. */
  protected readonly qualityClass = computed(
    () => this.themes.find((item) => item.id === this.theme())?.className ?? '',
  );

  /** Уровни для предпросмотра темы — не связаны с потоком. */
  protected readonly previewLevels: readonly QualityInterface[] = [
    { id: '360', label: '360p' },
    { id: '720', label: '720p' },
    { id: '1080', label: '1080p' },
  ];

  /** Выбранный уровень в предпросмотре. */
  protected readonly previewLevel = signal<string | null>('720');

  /** Дефолты CSS-переменных компонента — публичный контракт. */
  protected readonly cssVariables = [
    { name: '--ngx-quality-bg', defaultValue: 'rgba(0, 0, 0, 0.6)' },
    { name: '--ngx-quality-color', defaultValue: '#ffffff' },
    {
      name: '--ngx-quality-border-color',
      defaultValue: 'rgba(255, 255, 255, 0.3)',
    },
    { name: '--ngx-quality-border-radius', defaultValue: '0.375rem' },
    { name: '--ngx-quality-padding', defaultValue: '0.25rem 0.5rem' },
    { name: '--ngx-quality-font-size', defaultValue: '0.8125rem' },
    { name: '--ngx-quality-focus-color', defaultValue: '#60a5fa' },
    { name: '--ngx-quality-transition', defaultValue: '0.15s ease' },
  ] as const;

  protected selectTheme(id: QualityThemeId): void {
    this.theme.set(id);
  }

  protected onLevelsChange(levels: readonly QualityInterface[]): void {
    this.levels.set(levels);

    const selected = this.level();

    if (selected !== null && !levels.some((item) => item.id === selected)) {
      this.level.set(null);
    }
  }

  protected onLevelChange(level: QualityInterface | null): void {
    this.currentLevel.set(level);
  }

  protected onError(error: VideoError | Event): void {
    // На `<video>` имя Output `error` совпадает с нативным событием:
    // Angular позовёт обработчик и для него. Отличаем по полю code.
    if (!isVideoError(error)) {
      return;
    }

    this.error.set(error);
  }

  protected togglePlay(): void {
    this.video.toggle();
  }

  protected toggleEnabled(): void {
    this.error.set(null);
    this.enabled.update((value) => !value);
  }

  protected toggleAutoplay(): void {
    this.autoplay.update((value) => !value);
  }
}
