import type { Locale } from '../../../../i18n/types/locale.type';

export interface DashSourceDemoCopy {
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
    readonly level: string;
  };
  readonly errorCodeLabel: string;
  readonly note: string;
  readonly capabilitiesTitle: string;
  readonly table: {
    readonly what: string;
    readonly value: string;
    readonly behavior: string;
    readonly levelsCountSuffix: string;
    readonly errorNone: string;
    readonly rows: {
      readonly source: {
        readonly behavior: string;
      };
      readonly autoplay: {
        readonly value: string;
        readonly behavior: string;
      };
      readonly enabled: {
        readonly value: string;
        readonly behavior: string;
      };
      readonly level: {
        readonly value: string;
        readonly behavior: string;
      };
      readonly levelsChange: {
        readonly behavior: string;
      };
      readonly levelChange: {
        readonly behavior: string;
      };
      readonly error: {
        readonly behavior: string;
      };
    };
  };
  readonly examples: {
    readonly basic: {
      readonly title: string;
      readonly text: string;
    };
    readonly levels: {
      readonly title: string;
      readonly text: string;
    };
    readonly errors: {
      readonly title: string;
      readonly text: string;
    };
  };
  readonly code: {
    readonly basic: string;
    readonly levels: string;
    readonly errors: string;
  };
}

/** Тексты демо DashSource на двух локалях; проверяются типом `DashSourceDemoCopy`. */
export const DASH_SOURCE_DEMO_COPY: Readonly<
  Record<Locale, DashSourceDemoCopy>
> = {
  ru: {
    useCases: [
      'Воспроизводить DASH-поток, например файл .mpd.',
      'Получить список уровней качества и ошибки.',
    ],
    hint: 'Поток играет через dash.js: плеер получает манифест, а выпадающий список показывает уровни из <code>levelsChange</code>. Выбор уровня уходит в Input <code>level</code>, «Auto» — это <code>null</code>. Кнопки «Поток» и «autoplay» переключают Inputs директивы.',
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
      level: 'level',
    },
    errorCodeLabel: 'code:',
    note: 'Директива не управляет интерфейсом: выпадающий список, статус и обработку ошибок рисует демо. <code>autoplay</code> применяется при следующей инициализации потока — переключите «Поток» выкл/вкл, чтобы применить его к уже загруженному потоку. <code>enabled = false</code> вызывает <code>player.reset()</code> и <code>player.destroy()</code>, убирает <code>src</code> и вызывает <code>video.load()</code>. <code>levelChange</code> сообщает уже отрисованный уровень в ручном режиме и <code>null</code> в автоматическом (<code>QUALITY_CHANGE_RENDERED</code>): пока доигрывается буфер, фактический уровень отстаёт от выбранного в выпадающем списке. DASH играется только через MSE: без <code>MediaSource</code> или при <code>dashjs.supportsMediaSource() === false</code> директива эмитит <code>source-not-supported</code>, нативного фолбэка нет. На <code>&lt;video&gt;</code> имя Output <code>error</code> совпадает с нативным событием, поэтому демо отбрасывает события без <code>code</code>.',
    capabilitiesTitle: 'Что умеет директива',
    table: {
      what: 'Что',
      value: 'Значение в демо',
      behavior: 'Поведение',
      levelsCountSuffix: 'уровней',
      errorNone: 'нет',
      rows: {
        source: {
          behavior:
            'URL манифеста строкой; <code>null</code> и пустая строка выгружают поток',
        },
        autoplay: {
          value: 'выключен, переключатель',
          behavior:
            'запускает <code>video.play()</code> после <code>STREAM_INITIALIZED</code>',
        },
        enabled: {
          value: 'включено, переключатель',
          behavior:
            '<code>false</code> вызывает <code>player.reset()</code>, <code>player.destroy()</code> и очищает источник',
        },
        level: {
          value: 'Auto или <code>id</code> уровня',
          behavior:
            '<code>null</code> — auto (<code>streaming.abr.autoSwitchBitrate.video = true</code>), неизвестный <code>id</code> игнорируется',
        },
        levelsChange: {
          behavior:
            "уровни из <code>getRepresentationsByType('video')</code> после <code>STREAM_INITIALIZED</code>, без «auto»",
        },
        levelChange: {
          behavior:
            'фактический уровень на <code>QUALITY_CHANGE_RENDERED</code>; <code>null</code> — auto',
        },
        error: {
          behavior:
            'фатальные ошибки dash.js, неподдерживаемый браузер, блокировка autoplay',
        },
      },
    },
    examples: {
      basic: {
        title: 'Базовая разметка',
        text: 'Директива вешается на <code>&lt;video&gt;</code> и работает вместе с <code>ngxVideo</code>, но не требует его. Манифест грузит dash.js; <code>fetch</code> и <code>HttpClient</code> не используются.',
      },
      levels: {
        title: 'Уровни и выбор качества',
        text: '<code>levelsChange</code> приносит уровни без «auto», а <code>levelChange</code> сообщает фактический уровень в ручном режиме и <code>null</code> в автоматическом. Значение выпадающего списка — <code>id</code> уровня; «Auto» — это <code>null</code>. Ручной выбор выключает ABR, «Auto» снова включает его.',
      },
      errors: {
        title: 'Ошибки, autoplay и SSR',
        text: 'Фатальные ошибки приходят в <code>error</code> с кодом <code>network</code>, <code>decode</code>, <code>source-not-supported</code>, <code>playback-blocked</code> или <code>unknown</code>. Автоматического recover нет. На <code>&lt;video&gt;</code> этот же обработчик получает нативное событие <code>error</code>, поэтому <code>VideoError</code> отличают по полю <code>code</code>. На сервере директива не трогает DOM и не импортирует dash.js.',
      },
    },
    code: {
      basic: `// player.component.ts
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { DashSourceDirective } from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, DashSourceDirective],
  providers: [VideoService],
  template: \`
    <video ngxVideo [ngxDashSource]="src" playsinline></video>
  \`,
})
export class PlayerComponent {
  readonly src = 'https://dash.akamaized.net/envivio/EnvivioDash3/manifest.mpd';
}`,

      levels: `// player.component.ts
readonly levels = signal<readonly QualityInterface[]>([]);
readonly level = signal<string | null>(null);

protected onLevelsChange(levels: readonly QualityInterface[]): void {
  this.levels.set(levels);
}

protected onLevelChange(level: QualityInterface | null): void {
  this.currentLevel.set(level);
}

protected onLevelSelect(event: Event): void {
  const value = (event.target as HTMLSelectElement).value;
  this.level.set(value === '' ? null : value);
}

<!-- player.component.html -->
<video
  ngxVideo
  [ngxDashSource]="src"
  [level]="level()"
  (levelsChange)="onLevelsChange($event)"
  (levelChange)="onLevelChange($event)"
></video>

<select [value]="level() ?? ''" (change)="onLevelSelect($event)">
  <option value="">Авто</option>
  @for (item of levels(); track item.id) {
    <option [value]="item.id">{{ item.label }}</option>
  }
</select>`,

      errors: `// player.component.ts
import { inject } from '@angular/core';
import { NGX_VIDEO_I18N } from '@erridyum/ngx-video-core';
import type { VideoError } from '@erridyum/ngx-video-core';

readonly videoI18n = inject(NGX_VIDEO_I18N);

protected onError(error: VideoError | Event): void {
  // На <video> имя Output совпадает с нативным событием error:
  // обработчик получает и его. У VideoError есть только code и cause.
  if (!isVideoError(error)) {
    return;
  }

  this.error.set(error);
  // error.code: network | decode | source-not-supported
  //            | playback-blocked | unknown
}

<!-- player.component.html -->
<video
  ngxVideo
  [ngxDashSource]="src"
  [autoplay]="false"
  [enabled]="enabled()"
  (error)="onError($event)"
></video>

@if (error(); as error) {
  <p role="alert">{{ videoI18n().errors[error.code] }} ({{ error.code }})</p>
}

// SSR: dashjs импортируется динамически только в браузере.
// Нативного DASH в браузерах нет: без MediaSource директива
// эмитит source-not-supported, фолбэка через video.src не будет.`,
    },
  },
  en: {
    useCases: [
      'Play a DASH stream, for example an .mpd file.',
      'Get the available quality levels and errors.',
    ],
    hint: 'The stream plays through dash.js: the player gets the manifest, and the dropdown lists the levels from <code>levelsChange</code>. The selected level goes into the <code>level</code> input, and "Auto" means <code>null</code>. The "Stream" and "autoplay" buttons toggle the directive\'s inputs.',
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
      level: 'level',
    },
    errorCodeLabel: 'code:',
    note: 'The directive does not manage the interface: the demo renders the dropdown, status, and error handling. <code>autoplay</code> takes effect the next time the stream is initialized — toggle "Stream" off and on to apply it to an already loaded stream. <code>enabled = false</code> calls <code>player.reset()</code> and <code>player.destroy()</code>, removes <code>src</code>, and calls <code>video.load()</code>. <code>levelChange</code> reports the rendered level in manual mode and <code>null</code> in automatic mode (<code>QUALITY_CHANGE_RENDERED</code>): while the buffer is still playing, the actual level lags behind the one selected in the dropdown. DASH plays only through MSE: without <code>MediaSource</code>, or when <code>dashjs.supportsMediaSource() === false</code>, the directive emits <code>source-not-supported</code>; there is no native fallback. On <code>&lt;video&gt;</code>, the Output named <code>error</code> matches the native event, so the demo ignores events without <code>code</code>.',
    capabilitiesTitle: 'What the directive can do',
    table: {
      what: 'What',
      value: 'Value in the demo',
      behavior: 'Behavior',
      levelsCountSuffix: 'levels',
      errorNone: 'none',
      rows: {
        source: {
          behavior:
            'The manifest URL as a string; <code>null</code> and an empty string unload the stream',
        },
        autoplay: {
          value: 'off, toggle',
          behavior:
            'starts <code>video.play()</code> after <code>STREAM_INITIALIZED</code>',
        },
        enabled: {
          value: 'on, toggle',
          behavior:
            '<code>false</code> calls <code>player.reset()</code>, <code>player.destroy()</code>, and clears the source',
        },
        level: {
          value: 'Auto or the level <code>id</code>',
          behavior:
            '<code>null</code> — automatic selection (<code>streaming.abr.autoSwitchBitrate.video = true</code>); an unknown <code>id</code> is ignored',
        },
        levelsChange: {
          behavior:
            'levels from <code>getRepresentationsByType(\'video\')</code> after <code>STREAM_INITIALIZED</code>, without "auto"',
        },
        levelChange: {
          behavior:
            'the actual level on <code>QUALITY_CHANGE_RENDERED</code>; <code>null</code> — automatic selection',
        },
        error: {
          behavior:
            'fatal dash.js errors, an unsupported browser, blocked autoplay',
        },
      },
    },
    examples: {
      basic: {
        title: 'Basic markup',
        text: 'The directive is attached to <code>&lt;video&gt;</code> and works alongside <code>ngxVideo</code>, but does not require it. dash.js loads the manifest; <code>fetch</code> and <code>HttpClient</code> are not used.',
      },
      levels: {
        title: 'Levels and quality selection',
        text: '<code>levelsChange</code> delivers the levels without "auto", and <code>levelChange</code> reports the actual level in manual mode and <code>null</code> in automatic mode. The dropdown value is the level <code>id</code>; "Auto" means <code>null</code>. A manual choice turns ABR off, and "Auto" turns it back on.',
      },
      errors: {
        title: 'Errors, autoplay, and SSR',
        text: 'Fatal errors arrive in <code>error</code> with the code <code>network</code>, <code>decode</code>, <code>source-not-supported</code>, <code>playback-blocked</code>, or <code>unknown</code>. There is no automatic recover. On <code>&lt;video&gt;</code>, the same handler also receives the native <code>error</code> event, so <code>VideoError</code> is distinguished by the <code>code</code> field. On the server, the directive does not touch the DOM and does not import dash.js.',
      },
    },
    code: {
      basic: `// player.component.ts
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { DashSourceDirective } from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, DashSourceDirective],
  providers: [VideoService],
  template: \`
    <video ngxVideo [ngxDashSource]="src" playsinline></video>
  \`,
})
export class PlayerComponent {
  readonly src = 'https://dash.akamaized.net/envivio/EnvivioDash3/manifest.mpd';
}`,

      levels: `// player.component.ts
readonly levels = signal<readonly QualityInterface[]>([]);
readonly level = signal<string | null>(null);

protected onLevelsChange(levels: readonly QualityInterface[]): void {
  this.levels.set(levels);
}

protected onLevelChange(level: QualityInterface | null): void {
  this.currentLevel.set(level);
}

protected onLevelSelect(event: Event): void {
  const value = (event.target as HTMLSelectElement).value;
  this.level.set(value === '' ? null : value);
}

<!-- player.component.html -->
<video
  ngxVideo
  [ngxDashSource]="src"
  [level]="level()"
  (levelsChange)="onLevelsChange($event)"
  (levelChange)="onLevelChange($event)"
></video>

<select [value]="level() ?? ''" (change)="onLevelSelect($event)">
  <option value="">Auto</option>
  @for (item of levels(); track item.id) {
    <option [value]="item.id">{{ item.label }}</option>
  }
</select>`,

      errors: `// player.component.ts
import { inject } from '@angular/core';
import { NGX_VIDEO_I18N } from '@erridyum/ngx-video-core';
import type { VideoError } from '@erridyum/ngx-video-core';

readonly videoI18n = inject(NGX_VIDEO_I18N);

protected onError(error: VideoError | Event): void {
  // On <video>, the Output name matches the native error event:
  // the handler receives that event too. VideoError has only code and cause.
  if (!isVideoError(error)) {
    return;
  }

  this.error.set(error);
  // error.code: network | decode | source-not-supported
  //            | playback-blocked | unknown
}

<!-- player.component.html -->
<video
  ngxVideo
  [ngxDashSource]="src"
  [autoplay]="false"
  [enabled]="enabled()"
  (error)="onError($event)"
></video>

@if (error(); as error) {
  <p role="alert">{{ videoI18n().errors[error.code] }} ({{ error.code }})</p>
}

// SSR: dashjs is imported dynamically in the browser only.
// Browsers have no native DASH: without MediaSource the directive
// emits source-not-supported; there is no fallback through video.src.`,
    },
  },
};
