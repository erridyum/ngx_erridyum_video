import type { Locale } from '../../../../i18n/types/locale.type';

export interface HlsSourceDemoCopy {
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

/** Тексты демо HlsSource на двух локалях; проверяются типом `HlsSourceDemoCopy`. */
export const HLS_SOURCE_DEMO_COPY: Readonly<Record<Locale, HlsSourceDemoCopy>> =
  {
    ru: {
      useCases: [
        'Воспроизводить HLS-поток, например файл .m3u8.',
        'Получить список уровней качества и ошибки.',
        'Использовать нативный HLS там, где hls.js не нужен.',
      ],
      hint: 'Поток играет через hls.js: плеер получает манифест, а выпадающий список показывает уровни из <code>levelsChange</code>. Выбор уровня уходит в Input <code>level</code>, «Auto» — это <code>null</code>. Кнопки «Поток» и «autoplay» переключают Inputs директивы.',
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
      note: 'Директива не управляет интерфейсом: выпадающий список, статус и обработку ошибок рисует демо. <code>autoplay</code> применяется при следующей инициализации источника (в MSE-пути — после парсинга манифеста, в native — сразу) — переключите «Поток» выкл/вкл, чтобы применить его к уже загруженному потоку. <code>enabled = false</code> уничтожает hls.js, убирает <code>src</code> и вызывает <code>video.load()</code>. Без MSE (iOS Safari) директива не грузит hls.js, а выставляет <code>video.src</code> — уровней в этом режиме нет. На <code>&lt;video&gt;</code> имя Output <code>error</code> совпадает с нативным событием, поэтому демо отбрасывает события без <code>code</code>.',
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
              'запускает <code>video.play()</code> после инициализации источника (MSE — после <code>MANIFEST_PARSED</code>, native — сразу)',
          },
          enabled: {
            value: 'включено, переключатель',
            behavior: '<code>false</code> уничтожает hls.js и очищает источник',
          },
          level: {
            value: 'Auto или <code>id</code> уровня',
            behavior:
              '<code>null</code> — auto (<code>currentLevel = -1</code>), неизвестный <code>id</code> игнорируется',
          },
          levelsChange: {
            behavior: 'доступные уровни после парсинга манифеста, без «auto»',
          },
          levelChange: {
            behavior:
              'фактический уровень на <code>LEVEL_SWITCHED</code>; <code>null</code> — auto',
          },
          error: {
            behavior:
              'фатальные ошибки hls.js, неподдерживаемый браузер, блокировка autoplay',
          },
        },
      },
      examples: {
        basic: {
          title: 'Базовая разметка',
          text: 'Директива вешается на <code>&lt;video&gt;</code> и работает вместе с <code>ngxVideo</code>, но не требует его. Манифест грузит hls.js; <code>fetch</code> и <code>HttpClient</code> не используются.',
        },
        levels: {
          title: 'Уровни и выбор качества',
          text: '<code>levelsChange</code> приносит уровни без «auto», а <code>levelChange</code> сообщает фактический уровень в ручном режиме и <code>null</code> в автоматическом. Значение выпадающего списка — <code>id</code> уровня; «Auto» — это <code>null</code>.',
        },
        errors: {
          title: 'Ошибки, autoplay и SSR',
          text: 'Фатальные ошибки приходят в <code>error</code> с кодом <code>network</code>, <code>decode</code>, <code>source-not-supported</code>, <code>playback-blocked</code> или <code>unknown</code>. Автоматического recover нет. На <code>&lt;video&gt;</code> этот же обработчик получает нативное событие <code>error</code>, поэтому <code>VideoError</code> отличают по полю <code>code</code>. На сервере директива не трогает DOM и не импортирует hls.js.',
        },
      },
      code: {
        basic: `// player.component.ts
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { HlsSourceDirective } from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, HlsSourceDirective],
  providers: [VideoService],
  template: \`
    <video ngxVideo [ngxHlsSource]="src" playsinline></video>
  \`,
})
export class PlayerComponent {
  readonly src = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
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
  [ngxHlsSource]="src"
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
  [ngxHlsSource]="src"
  [autoplay]="false"
  [enabled]="enabled()"
  (error)="onError($event)"
></video>

@if (error(); as error) {
  <p role="alert">{{ videoI18n().errors[error.code] }} ({{ error.code }})</p>
}

// SSR: hls.js импортируется динамически только в браузере.
// На сервере директива не трогает DOM и не загружает манифест.`,
      },
    },
    en: {
      useCases: [
        'Play an HLS stream, for example an .m3u8 file.',
        'Get the available quality levels and errors.',
        "Use native HLS where hls.js isn't needed.",
      ],
      hint: 'The stream plays through hls.js: the player gets the manifest, and the dropdown lists the levels from <code>levelsChange</code>. The selected level goes into the <code>level</code> input, and "Auto" means <code>null</code>. The "Stream" and "autoplay" buttons toggle the directive\'s inputs.',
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
      note: 'The directive does not manage the interface: the demo renders the dropdown, status, and error handling. <code>autoplay</code> takes effect the next time the source is initialized (in the MSE path after the manifest is parsed, in native mode immediately) — toggle "Stream" off and on to apply it to an already loaded stream. <code>enabled = false</code> destroys hls.js, removes <code>src</code>, and calls <code>video.load()</code>. Without MSE (iOS Safari), the directive does not load hls.js and sets <code>video.src</code> instead — there are no levels in this mode. On <code>&lt;video&gt;</code>, the Output named <code>error</code> matches the native event, so the demo ignores events without <code>code</code>.',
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
              'starts <code>video.play()</code> after source initialization (MSE — after <code>MANIFEST_PARSED</code>, native — immediately)',
          },
          enabled: {
            value: 'on, toggle',
            behavior:
              '<code>false</code> destroys hls.js and clears the source',
          },
          level: {
            value: 'Auto or the level <code>id</code>',
            behavior:
              '<code>null</code> — automatic selection (<code>currentLevel = -1</code>); an unknown <code>id</code> is ignored',
          },
          levelsChange: {
            behavior:
              'available levels after the manifest is parsed, without "auto"',
          },
          levelChange: {
            behavior:
              'the actual level on <code>LEVEL_SWITCHED</code>; <code>null</code> — automatic selection',
          },
          error: {
            behavior:
              'fatal hls.js errors, an unsupported browser, blocked autoplay',
          },
        },
      },
      examples: {
        basic: {
          title: 'Basic markup',
          text: 'The directive is attached to <code>&lt;video&gt;</code> and works alongside <code>ngxVideo</code>, but does not require it. hls.js loads the manifest; <code>fetch</code> and <code>HttpClient</code> are not used.',
        },
        levels: {
          title: 'Levels and quality selection',
          text: '<code>levelsChange</code> delivers the levels without "auto", and <code>levelChange</code> reports the actual level in manual mode and <code>null</code> in automatic mode. The dropdown value is the level <code>id</code>; "Auto" means <code>null</code>.',
        },
        errors: {
          title: 'Errors, autoplay, and SSR',
          text: 'Fatal errors arrive in <code>error</code> with the code <code>network</code>, <code>decode</code>, <code>source-not-supported</code>, <code>playback-blocked</code>, or <code>unknown</code>. There is no automatic recover. On <code>&lt;video&gt;</code>, the same handler also receives the native <code>error</code> event, so <code>VideoError</code> is distinguished by the <code>code</code> field. On the server, the directive does not touch the DOM and does not import hls.js.',
        },
      },
      code: {
        basic: `// player.component.ts
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { HlsSourceDirective } from '@erridyum/ngx-video-sources';

@Component({
  imports: [VideoDirective, HlsSourceDirective],
  providers: [VideoService],
  template: \`
    <video ngxVideo [ngxHlsSource]="src" playsinline></video>
  \`,
})
export class PlayerComponent {
  readonly src = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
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
  [ngxHlsSource]="src"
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
  [ngxHlsSource]="src"
  [autoplay]="false"
  [enabled]="enabled()"
  (error)="onError($event)"
></video>

@if (error(); as error) {
  <p role="alert">{{ videoI18n().errors[error.code] }} ({{ error.code }})</p>
}

// SSR: hls.js is imported dynamically in the browser only.
// On the server, the directive does not touch the DOM and does not load the manifest.`,
      },
    },
  };
