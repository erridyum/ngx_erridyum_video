import type { Locale } from '../../../../i18n/types/locale.type';
import type { QualityThemeId } from '../types/quality-theme-id.type';

export interface QualitySwitcherDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly qualityLabel: string;
  readonly streamLabel: string;
  readonly streamOn: string;
  readonly streamOff: string;
  readonly autoplayLabel: string;
  readonly autoplayOn: string;
  readonly autoplayOff: string;
  readonly timeUnit: string;
  readonly status: {
    readonly state: string;
    readonly currentTime: string;
    readonly levels: string;
    readonly currentLevel: string;
    readonly selectedId: string;
  };
  readonly errorCodeLabel: string;
  readonly note: string;
  readonly capabilitiesTitle: string;
  readonly table: {
    readonly what: string;
    readonly value: string;
    readonly behavior: string;
    readonly rows: {
      readonly levels: {
        readonly valueSuffix: string;
        readonly behavior: string;
      };
      readonly level: {
        readonly behavior: string;
      };
      readonly levelChange: {
        readonly value: string;
        readonly behavior: string;
      };
      readonly customClass: {
        readonly behavior: string;
      };
      readonly ariaLabel: {
        readonly value: string;
        readonly behavior: string;
      };
      readonly cssVariables: {
        readonly label: string;
        readonly value: string;
        readonly behavior: string;
      };
      readonly auto: {
        readonly value: string;
        readonly behavior: string;
      };
      readonly state: {
        readonly label: string;
        readonly value: string;
        readonly behavior: string;
      };
    };
  };
  readonly style: {
    readonly title: string;
    readonly text: string;
    readonly themeGroupLabel: string;
    readonly themes: Readonly<Record<QualityThemeId, string>>;
    readonly previewLabel: string;
    readonly defaultsLabel: string;
    readonly variables: {
      readonly variable: string;
      readonly defaultValue: string;
    };
    readonly noCustomClass: string;
  };
  readonly examples: {
    readonly basic: {
      readonly title: string;
      readonly text: string;
    };
    readonly dash: {
      readonly title: string;
      readonly text: string;
    };
    readonly styling: {
      readonly title: string;
      readonly text: string;
    };
  };
  readonly code: {
    readonly basic: string;
    readonly dash: string;
    readonly styling: string;
  };
}

/** Тексты демо QualitySwitcher на двух локалях; проверяются типом `QualitySwitcherDemoCopy`. */
export const QUALITY_SWITCHER_DEMO_COPY: Readonly<
  Record<Locale, QualitySwitcherDemoCopy>
> = {
  ru: {
    useCases: ['Дать пользователю выбрать качество HLS- или DASH-потока.'],
    hint: 'Компонент только выбирает <code>id</code>: применение качества делает директива через <code>[level]</code>, а фактический уровень приходит из её <code>(levelChange)</code>. Пока идёт переключение, подпись может отставать от выпадающего списка — это поведение источника, а не компонента.',
    qualityLabel: 'Качество',
    streamLabel: 'Поток',
    streamOn: 'вкл',
    streamOff: 'выкл',
    autoplayLabel: 'autoplay',
    autoplayOn: 'вкл',
    autoplayOff: 'выкл',
    timeUnit: 'с',
    status: {
      state: 'state',
      currentTime: 'currentTime',
      levels: 'levels',
      currentLevel: 'currentLevel',
      selectedId: 'selected id',
    },
    errorCodeLabel: 'code:',
    note: '<code>levelsChange</code> приносит уровни без «auto», <code>[level]</code> применяет выбранный <code>id</code>, а <code>levelChange</code> директивы сообщает фактический уровень. Если выбранный <code>id</code> исчез из нового списка, демо сбрасывает <code>level</code> в <code>null</code>. Пустой <code>levels</code> оставляет в выпадающем списке один пункт Auto. Компонент не грузит манифесты и не вызывает медиа-API: <code>autoplay</code>, <code>enabled</code> и ошибки — это Inputs и Outputs директивы.',
    capabilitiesTitle: 'Что умеет компонент',
    table: {
      what: 'Что',
      value: 'Значение в демо',
      behavior: 'Поведение',
      rows: {
        levels: {
          valueSuffix: 'уровней из директивы',
          behavior:
            'порядок сохраняется; нет сортировки, дедупликации, фильтрации и добавления отсутствующего уровня',
        },
        level: {
          behavior:
            '<code>id</code> выбранного уровня; <code>null</code> — Auto; неизвестный <code>id</code> показывает Auto и ничего не эмитит',
        },
        levelChange: {
          value: 'эмитит <code>string | null</code>',
          behavior:
            "<code>''</code> → <code>null</code>, иначе <code>id</code> строкой; только на нативное <code>change</code>",
        },
        customClass: {
          behavior:
            'класс на хосте через <code>classList</code> + <code>effect()</code>, ручные классы не затираются; темы ниже меняют CSS-переменные',
        },
        ariaLabel: {
          value: 'по умолчанию «Качество видео»',
          behavior:
            'уходит в <code>aria-label</code> нативного выпадающего списка',
        },
        cssVariables: {
          label: 'CSS-переменные',
          value: '8 токенов <code>--ngx-quality-*</code>',
          behavior:
            'дефолты в <code>:host</code>; переопределяются на элементе или через <code>customClass</code>',
        },
        auto: {
          value: "первый пункт, значение <code>''</code>",
          behavior:
            '<code>null</code> в Input и Output; в списке уровней «auto» нет',
        },
        state: {
          label: 'Состояние и манифесты',
          value: 'нет',
          behavior:
            'компонент не хранит выбранное значение, не парсит манифесты, не использует <code>fetch</code>/<code>HttpClient</code>, <code>VideoService</code> и медиа-API',
        },
      },
    },
    style: {
      title: 'Кастомизация стилей',
      text: 'CSS-переменные — публичный контракт с дефолтами в <code>:host</code>. Переключатель меняет класс в <code>customClass</code> и у выпадающего списка, и у предпросмотра: класс вешается на хост <code>&lt;ngx-quality-switcher&gt;</code>, а внутри остаётся тот же нативный <code>&lt;select&gt;</code>. Классы, заданные вручную, не затираются.',
      themeGroupLabel: 'Тема оформления выпадающего списка качества',
      themes: {
        default: 'По умолчанию',
        emerald: 'Изумруд',
        compact: 'Компактный',
        light: 'Светлый',
      },
      previewLabel: 'Предпросмотр',
      defaultsLabel: 'Дефолты в <code>:host</code>',
      variables: {
        variable: 'Переменная',
        defaultValue: 'По умолчанию',
      },
      noCustomClass: 'customClass не задан',
    },
    examples: {
      basic: {
        title: 'Базовая разметка с HLS',
        text: 'Уровни приходят из <code>levelsChange</code> директивы, выбор уходит в <code>[level]</code>, а <code>levelChange</code> компонента отдаёт <code>id</code> или <code>null</code>. «Auto» — это <code>null</code>.',
      },
      dash: {
        title: 'Интеграция с DASH',
        text: 'Контракт компонента не зависит от источника: с <code>DashSourceDirective</code> меняется только директива. Помните о разных типах: у компонента <code>levelChange</code> — <code>string | null</code>, у директивы — <code>QualityInterface | null</code>.',
      },
      styling: {
        title: 'Стилизация и доступность',
        text: 'Вся кастомизация — CSS-переменные <code>--ngx-quality-*</code> и <code>customClass</code> на хосте; <code>ng-template</code> не нужен, внутренность — нативный <code>&lt;select&gt;</code>. <code>ariaLabel</code> задаёт доступное имя.',
      },
    },
    code: {
      basic: `// player.component.ts
import { signal } from '@angular/core';
import type { QualityInterface } from '@erridyum/ngx-video-core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import {
  HlsSourceDirective,
  QualitySwitcherComponent,
} from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, HlsSourceDirective, QualitySwitcherComponent],
  providers: [VideoService],
  template: \`
    <video
      ngxVideo
      [ngxHlsSource]="src"
      [level]="level()"
      (levelsChange)="onLevelsChange($event)"
      (levelChange)="onLevelChange($event)"
      playsinline
    ></video>

    <ngx-quality-switcher
      [levels]="levels()"
      [level]="level()"
      (levelChange)="level.set($event)"
    />
  \`,
})
export class PlayerComponent {
  readonly src = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

  // id для компонента и Input level директивы; null — Auto.
  readonly level = signal<string | null>(null);

  // Уровни приходят из levelsChange директивы.
  readonly levels = signal<readonly QualityInterface[]>([]);

  // Фактический уровень из levelChange директивы — для подписи.
  readonly currentLevel = signal<QualityInterface | null>(null);

  protected onLevelsChange(levels: readonly QualityInterface[]): void {
    this.levels.set(levels);

    // Выбранный id исчез из списка — возвращаемся к Auto.
    if (this.level() !== null && !levels.some((item) => item.id === this.level())) {
      this.level.set(null);
    }
  }

  protected onLevelChange(level: QualityInterface | null): void {
    this.currentLevel.set(level);
  }
}`,

      dash: `// player.component.ts
import {
  DashSourceDirective,
  QualitySwitcherComponent,
} from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, DashSourceDirective, QualitySwitcherComponent],
  // ...
})
export class DashPlayerComponent {
  readonly dashSrc = 'https://example.com/stream.mpd';
  // levels, level и currentLevel — как в HLS-примере.
}

<!-- player.component.html -->
<video
  ngxVideo
  [ngxDashSource]="dashSrc"
  [level]="level()"
  (levelsChange)="onLevelsChange($event)"
  (levelChange)="onLevelChange($event)"
  playsinline
></video>

<ngx-quality-switcher
  [levels]="levels()"
  [level]="level()"
  (levelChange)="level.set($event)"
/>

// Контракт компонента не зависит от источника:
//   levelChange компонента — string | null (id уровня);
//   levelChange директивы  — QualityInterface | null (фактический уровень).
// DASH без MSE не играется: levelsChange не эмитится, список остаётся пустым.`,

      styling: `<!-- player.component.html -->
<ngx-quality-switcher
  customClass="player-quality"
  ariaLabel="Выберите качество видео"
  [levels]="levels()"
  [level]="level()"
  (levelChange)="level.set($event)"
/>

/* player.component.scss — scoped-стили, без ::ng-deep */
.player-quality {
  --ngx-quality-bg: #111827;
  --ngx-quality-color: #e5e7eb;
  --ngx-quality-border-color: #374151;
  --ngx-quality-border-radius: 999px;
  --ngx-quality-padding: 0.375rem 0.75rem;
  --ngx-quality-font-size: 0.875rem;
  --ngx-quality-focus-color: #34d399;
  --ngx-quality-transition: 0.2s ease;
}

// CSS-переменные — публичный контракт с дефолтами в :host.
// customClass вешается на <ngx-quality-switcher>, не на внутренний <select>.
// ariaLabel уходит в aria-label нативного выпадающего списка.`,
    },
  },
  en: {
    useCases: ['Let users choose the quality of an HLS or DASH stream.'],
    hint: "The component only selects an <code>id</code>: the directive applies the quality through <code>[level]</code>, and the actual level comes from its <code>(levelChange)</code>. While a switch is in progress, the label may lag behind the dropdown — that is the source's behavior, not the component's.",
    qualityLabel: 'Quality',
    streamLabel: 'Stream',
    streamOn: 'on',
    streamOff: 'off',
    autoplayLabel: 'autoplay',
    autoplayOn: 'on',
    autoplayOff: 'off',
    timeUnit: 's',
    status: {
      state: 'state',
      currentTime: 'currentTime',
      levels: 'levels',
      currentLevel: 'currentLevel',
      selectedId: 'selected id',
    },
    errorCodeLabel: 'code:',
    note: '<code>levelsChange</code> delivers the levels without "auto", <code>[level]</code> applies the selected <code>id</code>, and the directive\'s <code>levelChange</code> reports the actual level. If the selected <code>id</code> disappears from the new list, the demo resets <code>level</code> to <code>null</code>. An empty <code>levels</code> leaves just the Auto option in the dropdown. The component does not load manifests or call media APIs: <code>autoplay</code>, <code>enabled</code>, and errors are the directive\'s Inputs and Outputs.',
    capabilitiesTitle: 'What the component can do',
    table: {
      what: 'What',
      value: 'Value in the demo',
      behavior: 'Behavior',
      rows: {
        levels: {
          valueSuffix: 'levels from the directive',
          behavior:
            'the order is preserved; no sorting, deduplication, filtering, or adding a missing level',
        },
        level: {
          behavior:
            '<code>id</code> of the selected level; <code>null</code> — Auto; an unknown <code>id</code> shows Auto and emits nothing',
        },
        levelChange: {
          value: 'emits <code>string | null</code>',
          behavior:
            "<code>''</code> → <code>null</code>, otherwise the <code>id</code> as a string; only on the native <code>change</code>",
        },
        customClass: {
          behavior:
            'adds the class to the host through <code>classList</code> + <code>effect()</code>; manually set classes are not overwritten; the themes below change CSS variables',
        },
        ariaLabel: {
          value: 'defaults to "Video quality"',
          behavior:
            'ends up in the <code>aria-label</code> of the native select',
        },
        cssVariables: {
          label: 'CSS variables',
          value: '8 tokens <code>--ngx-quality-*</code>',
          behavior:
            'defaults in <code>:host</code>; overridden on the element or through <code>customClass</code>',
        },
        auto: {
          value: "the first option, value <code>''</code>",
          behavior:
            '<code>null</code> in the Input and Output; there is no "auto" in the level list',
        },
        state: {
          label: 'State and manifests',
          value: 'none',
          behavior:
            'the component does not store the selected value, does not parse manifests, and does not use <code>fetch</code>/<code>HttpClient</code>, <code>VideoService</code>, or media APIs',
        },
      },
    },
    style: {
      title: 'Style customization',
      text: 'CSS variables are a public contract with defaults in <code>:host</code>. The switch changes the class in <code>customClass</code> for both the dropdown and the preview: the class goes on the <code>&lt;ngx-quality-switcher&gt;</code> host, and the same native <code>&lt;select&gt;</code> stays inside. Manually set classes are not overwritten.',
      themeGroupLabel: 'Quality dropdown theme',
      themes: {
        default: 'Default',
        emerald: 'Emerald',
        compact: 'Compact',
        light: 'Light',
      },
      previewLabel: 'Preview',
      defaultsLabel: 'Defaults in <code>:host</code>',
      variables: {
        variable: 'Variable',
        defaultValue: 'Default',
      },
      noCustomClass: 'customClass not set',
    },
    examples: {
      basic: {
        title: 'Basic HLS markup',
        text: 'The levels come from the directive\'s <code>levelsChange</code>, the choice goes into <code>[level]</code>, and the component\'s <code>levelChange</code> emits the <code>id</code> or <code>null</code>. "Auto" means <code>null</code>.',
      },
      dash: {
        title: 'DASH integration',
        text: "The component's contract does not depend on the source: with <code>DashSourceDirective</code>, only the directive changes. Mind the different types: the component's <code>levelChange</code> is <code>string | null</code>, and the directive's is <code>QualityInterface | null</code>.",
      },
      styling: {
        title: 'Styling and accessibility',
        text: 'All customization goes through the <code>--ngx-quality-*</code> CSS variables and <code>customClass</code> on the host; no <code>ng-template</code> is needed, and the internals are a native <code>&lt;select&gt;</code>. <code>ariaLabel</code> sets the accessible name.',
      },
    },
    code: {
      basic: `// player.component.ts
import { signal } from '@angular/core';
import type { QualityInterface } from '@erridyum/ngx-video-core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import {
  HlsSourceDirective,
  QualitySwitcherComponent,
} from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, HlsSourceDirective, QualitySwitcherComponent],
  providers: [VideoService],
  template: \`
    <video
      ngxVideo
      [ngxHlsSource]="src"
      [level]="level()"
      (levelsChange)="onLevelsChange($event)"
      (levelChange)="onLevelChange($event)"
      playsinline
    ></video>

    <ngx-quality-switcher
      [levels]="levels()"
      [level]="level()"
      (levelChange)="level.set($event)"
    />
  \`,
})
export class PlayerComponent {
  readonly src = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

  // id for the component and the directive's level input; null — automatic selection.
  readonly level = signal<string | null>(null);

  // Levels come from the directive's levelsChange.
  readonly levels = signal<readonly QualityInterface[]>([]);

  // Actual level from the directive's levelChange — for the label.
  readonly currentLevel = signal<QualityInterface | null>(null);

  protected onLevelsChange(levels: readonly QualityInterface[]): void {
    this.levels.set(levels);

    // The selected id disappeared from the list — fall back to automatic selection.
    if (this.level() !== null && !levels.some((item) => item.id === this.level())) {
      this.level.set(null);
    }
  }

  protected onLevelChange(level: QualityInterface | null): void {
    this.currentLevel.set(level);
  }
}`,

      dash: `// player.component.ts
import {
  DashSourceDirective,
  QualitySwitcherComponent,
} from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, DashSourceDirective, QualitySwitcherComponent],
  // ...
})
export class DashPlayerComponent {
  readonly dashSrc = 'https://example.com/stream.mpd';
  // levels, level, and currentLevel — as in the HLS example.
}

<!-- player.component.html -->
<video
  ngxVideo
  [ngxDashSource]="dashSrc"
  [level]="level()"
  (levelsChange)="onLevelsChange($event)"
  (levelChange)="onLevelChange($event)"
  playsinline
></video>

<ngx-quality-switcher
  [levels]="levels()"
  [level]="level()"
  (levelChange)="level.set($event)"
/>

// The component's contract does not depend on the source:
//   the component's levelChange — string | null (the level id);
//   the directive's levelChange  — QualityInterface | null (the actual level).
// DASH does not play without MSE: levelsChange is not emitted, and the list stays empty.`,

      styling: `<!-- player.component.html -->
<ngx-quality-switcher
  customClass="player-quality"
  ariaLabel="Choose video quality"
  [levels]="levels()"
  [level]="level()"
  (levelChange)="level.set($event)"
/>

/* player.component.scss — scoped styles, no ::ng-deep */
.player-quality {
  --ngx-quality-bg: #111827;
  --ngx-quality-color: #e5e7eb;
  --ngx-quality-border-color: #374151;
  --ngx-quality-border-radius: 999px;
  --ngx-quality-padding: 0.375rem 0.75rem;
  --ngx-quality-font-size: 0.875rem;
  --ngx-quality-focus-color: #34d399;
  --ngx-quality-transition: 0.2s ease;
}

// CSS variables are a public contract with defaults in :host.
// customClass goes on <ngx-quality-switcher>, not on the inner <select>.
// ariaLabel goes into the aria-label of the native select.`,
    },
  },
};
