import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  NGX_VIDEO_I18N,
  formatVideoI18n,
  type VideoError,
} from '@erridyum/ngx-video-core';
import { ErrorDisplayComponent } from '@erridyum/ngx-video-extras';

import { CodeSnippetComponent } from '../../../../components/code-snippet/code-snippet';
import { DemoShellComponent } from '../../../../components/demo-shell/demo-shell';
import { LocaleService } from '../../../../i18n/services/locale.service';
import {
  I18N_DEMO_COPY,
  I18N_DEMO_MODE_IDS,
  type I18nDemoMode,
} from '../constants/i18n-demo.constants';
import { I18nDemoStore } from '../services/i18n-demo-store.service';

/**
 * Демо локализации: словарь переключается локально для этой страницы.
 *
 * Ошибка и таблица читают строки через `NGX_VIDEO_I18N`, поэтому переключатель
 * меняет их одновременно. Остальные страницы сайта продолжают работать со
 * словарём, выбранным по локали сайта.
 */
@Component({
  selector: 'app-i18n-demo',
  imports: [CodeSnippetComponent, DemoShellComponent, ErrorDisplayComponent],
  providers: [
    I18nDemoStore,
    {
      provide: NGX_VIDEO_I18N,
      useFactory: (store: I18nDemoStore) => store.dictionary,
      deps: [I18nDemoStore],
    },
  ],
  templateUrl: './i18n-demo.html',
  styleUrl: './i18n-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class I18nDemo {
  private readonly siteLocale = inject(LocaleService);
  private readonly store = inject(I18nDemoStore);
  private readonly i18n = inject(NGX_VIDEO_I18N);

  protected readonly text = computed(
    () => I18N_DEMO_COPY[this.siteLocale.locale()],
  );

  protected readonly modes = I18N_DEMO_MODE_IDS;
  protected readonly mode = this.store.mode.asReadonly();

  /** Ошибка для карточки ErrorDisplay; `null` — карточка скрыта. */
  protected readonly demoError = signal<VideoError | null>({
    code: 'network',
  });

  protected readonly rows = computed(() => {
    const i18n = this.i18n();

    return [
      {
        key: 'errors.network',
        value: i18n.errors.network,
      },
      {
        key: 'controls.playButton.play',
        value: i18n.controls.playButton.play,
      },
      {
        key: 'controls.playButton.pause',
        value: i18n.controls.playButton.pause,
      },
      {
        key: 'controls.fullscreenButton.enter',
        value: i18n.controls.fullscreenButton.enter,
      },
      {
        key: 'timeline.timeline.valueText',
        value: formatVideoI18n(i18n.timeline.timeline.valueText, {
          current: '01:20',
          duration: '04:05',
        }),
      },
      {
        key: 'extras.errorDisplay.retry',
        value: i18n.extras.errorDisplay.retry,
      },
      {
        key: 'sources.qualitySwitcher.auto',
        value: i18n.sources.qualitySwitcher.auto,
      },
      {
        key: 'capture.clipRecorder.start',
        value: i18n.capture.clipRecorder.start,
      },
    ];
  });

  /** Рецепты для блоков «Код примера». */
  protected readonly code = {
    ready: `import {
  NGX_VIDEO_I18N_RU,
  provideNgxVideoI18n,
} from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [provideNgxVideoI18n(NGX_VIDEO_I18N_RU)],
});`,

    own: `import {
  NGX_VIDEO_I18N_EN,
  provideNgxVideoI18n,
} from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [
    provideNgxVideoI18n(NGX_VIDEO_I18N_EN, {
      errors: {
        network: 'Das Video konnte nicht geladen werden.',
      },
      controls: {
        playButton: {
          play: 'Abspielen',
          pause: 'Pause',
        },
      },
    }),
  ],
});`,

    single: `import {
  NGX_VIDEO_I18N_RU,
  provideNgxVideoI18n,
} from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [
    provideNgxVideoI18n(NGX_VIDEO_I18N_RU, {
      errors: {
        network: 'Видео недоступно. Проверьте соединение и обновите страницу.',
      },
    }),
  ],
});`,

    runtime: `import { computed, signal } from '@angular/core';
import {
  NGX_VIDEO_I18N_EN,
  NGX_VIDEO_I18N_RU,
  provideNgxVideoI18n,
  type NgxVideoI18n,
} from '@erridyum/ngx-video-core';

const LIBRARY_I18N: Record<'en' | 'ru', NgxVideoI18n> = {
  en: NGX_VIDEO_I18N_EN,
  ru: NGX_VIDEO_I18N_RU,
};

const locale = signal<'en' | 'ru'>('en');
const i18n = computed(() => LIBRARY_I18N[locale()]);

bootstrapApplication(AppComponent, {
  providers: [provideNgxVideoI18n(i18n)],
});`,
  } as const;

  protected selectMode(mode: I18nDemoMode): void {
    this.store.mode.set(mode);
  }

  protected showError(): void {
    this.demoError.set({ code: 'network' });
  }

  protected onRetry(): void {
    this.demoError.set(null);
  }
}
