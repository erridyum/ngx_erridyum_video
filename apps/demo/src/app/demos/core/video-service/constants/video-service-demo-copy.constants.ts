import type { VideoState } from '@erridyum/ngx-video-core';

import type { Locale } from '../../../../i18n/types/locale.type';

/** Тексты демо `VideoService`; строки с разметкой хранятся как HTML. */
export interface VideoServiceDemoCopy {
  readonly title: string;
  readonly useCases: readonly string[];
  readonly controls: {
    readonly timelineLabel: string;
    readonly volumeLabel: string;
    readonly speedLabel: string;
    readonly fullscreen: {
      readonly enter: string;
      readonly exit: string;
    };
    readonly sound: {
      readonly mute: string;
      readonly unmute: string;
    };
  };
  readonly snippets: {
    readonly title: string;
    readonly hint: string;
    readonly titles: {
      readonly setup: string;
      readonly commands: string;
      readonly reactivity: string;
      readonly multiple: string;
      readonly errors: string;
    };
    readonly code: {
      readonly setup: string;
      readonly commands: string;
      readonly reactivity: string;
      readonly multiple: string;
      readonly errors: string;
    };
  };
  readonly table: {
    readonly caption: string;
    readonly columns: {
      readonly parameter: string;
      readonly value: string;
    };
    readonly groups: {
      readonly stateSignals: string;
      readonly derived: string;
      readonly rxjsMirrors: string;
    };
  };
  readonly stateLabels: Readonly<Record<VideoState, string>>;
  readonly secondsSuffix: string;
  readonly percentSuffix: string;
  readonly yes: string;
  readonly no: string;
}

export const VIDEO_SERVICE_DEMO_COPY: Readonly<
  Record<Locale, VideoServiceDemoCopy>
> = {
  ru: {
    title: 'VideoService',
    useCases: [
      'Следить за состоянием обычного <code>&lt;video&gt;</code> в Angular: воспроизведение, время, громкость, буфер и ошибки.',
      'Управлять им из своего интерфейса: запускать и ставить на паузу, перематывать, менять громкость и скорость.',
    ],
    controls: {
      timelineLabel: 'Позиция воспроизведения',
      volumeLabel: 'Громкость',
      speedLabel: 'Скорость',
      fullscreen: {
        enter: 'На весь экран',
        exit: 'Выйти',
      },
      sound: {
        mute: 'Выключить звук',
        unmute: 'Включить звук',
      },
    },
    snippets: {
      title: 'Код примера',
      hint: 'Раскройте блок — внутри HTML и TypeScript, которые можно скопировать в свой проект.',
      titles: {
        setup: 'Подключение сервиса',
        commands: 'Команды управления',
        reactivity: 'Сигналы и Observable',
        multiple: 'Несколько плееров',
        errors: 'Обработка ошибок',
      },
      code: {
        setup: `// player.component.ts
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';

@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  templateUrl: './player.component.html',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>`,

        commands: `<!-- player.component.html -->
<button type="button" (click)="video.toggle()">
  {{ video.isPlaying() ? 'Пауза' : 'Воспроизвести' }}
</button>

<input
  type="range"
  min="0"
  [max]="video.duration()"
  [value]="video.time()"
  (input)="onSeek($event)"
/>

<button type="button" (click)="video.toggleMute()">
  {{ video.muted() ? 'Включить звук' : 'Выключить звук' }}
</button>
<button type="button" (click)="video.toggleFullscreen()">
  {{ video.fullscreen() ? 'Выйти' : 'На весь экран' }}
</button>

// player.component.ts
protected onSeek(event: Event): void {
  this.video.seek(Number((event.target as HTMLInputElement).value));
}`,

        reactivity: `<!-- сигналы: шаблон обновляется сам -->
<span>{{ video.time() }} / {{ video.duration() }}</span>
<span>state: {{ video.state() }}</span>

// Observable-зеркало — когда нужны операторы RxJS
import { toSignal } from '@angular/core/rxjs-interop';

readonly buffered = toSignal(inject(VideoService).buffered$, {
  initialValue: 0,
});

<!-- либо напрямую в шаблоне -->
<span>{{ video.time$ | async }}</span>`,

        multiple: `@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  // свой экземпляр сервиса на каждый плеер
  providers: [VideoService],
  templateUrl: './player.component.html',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
}

<!-- без providers все <video ngxVideo> делили бы один root-сервис,
     и состояние перескакивало бы между элементами -->`,

        errors: `// player.component.ts
import { inject } from '@angular/core';
import { NGX_VIDEO_I18N } from '@erridyum/ngx-video-core';

readonly videoI18n = inject(NGX_VIDEO_I18N);

<!-- player.component.html -->
@if (video.error(); as error) {
  <p role="alert">{{ videoI18n().errors[error.code] }} ({{ error.code }})</p>
}

// повторный запуск после ошибки
protected retry(): void {
  this.video.seek(0);
  void this.video.play();
}`,
      },
    },
    table: {
      caption:
        'Все публичные поля <code>VideoService</code> — значения обновляются в реальном времени',
      columns: {
        parameter: 'Параметр',
        value: 'Значение',
      },
      groups: {
        stateSignals: 'Сигналы состояния',
        derived: 'Производные значения',
        rxjsMirrors: 'RxJS-зеркала (Observable)',
      },
    },
    stateLabels: {
      idle: 'idle — нет данных',
      playing: 'playing — воспроизведение',
      paused: 'paused — пауза',
      buffering: 'buffering — буферизация',
      seeking: 'seeking — перемотка',
      ended: 'ended — завершено',
      error: 'error — ошибка',
    },
    secondsSuffix: 'с',
    percentSuffix: ' %',
    yes: 'да',
    no: 'нет',
  },
  en: {
    title: 'VideoService',
    useCases: [
      'Track the state of a plain <code>&lt;video&gt;</code> in Angular: playback, time, volume, buffer, and errors.',
      'Control it from your own interface: play and pause, seek, change volume and playback speed.',
    ],
    controls: {
      timelineLabel: 'Playback position',
      volumeLabel: 'Volume',
      speedLabel: 'Speed',
      fullscreen: {
        enter: 'Fullscreen',
        exit: 'Exit',
      },
      sound: {
        mute: 'Mute',
        unmute: 'Unmute',
      },
    },
    snippets: {
      title: 'Code example',
      hint: 'Expand a block — it contains HTML and TypeScript you can copy into your project.',
      titles: {
        setup: 'Connecting the service',
        commands: 'Control commands',
        reactivity: 'Signals and Observables',
        multiple: 'Multiple players',
        errors: 'Error handling',
      },
      code: {
        setup: `// player.component.ts
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';

@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  templateUrl: './player.component.html',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}

<!-- player.component.html -->
<video ngxVideo [src]="src" playsinline></video>`,

        commands: `<!-- player.component.html -->
<button type="button" (click)="video.toggle()">
  {{ video.isPlaying() ? 'Pause' : 'Play' }}
</button>

<input
  type="range"
  min="0"
  [max]="video.duration()"
  [value]="video.time()"
  (input)="onSeek($event)"
/>

<button type="button" (click)="video.toggleMute()">
  {{ video.muted() ? 'Unmute' : 'Mute' }}
</button>
<button type="button" (click)="video.toggleFullscreen()">
  {{ video.fullscreen() ? 'Exit' : 'Fullscreen' }}
</button>

// player.component.ts
protected onSeek(event: Event): void {
  this.video.seek(Number((event.target as HTMLInputElement).value));
}`,

        reactivity: `<!-- signals: the template updates on its own -->
<span>{{ video.time() }} / {{ video.duration() }}</span>
<span>state: {{ video.state() }}</span>

// Observable mirror — when you need RxJS operators
import { toSignal } from '@angular/core/rxjs-interop';

readonly buffered = toSignal(inject(VideoService).buffered$, {
  initialValue: 0,
});

<!-- or directly in the template -->
<span>{{ video.time$ | async }}</span>`,

        multiple: `@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  // a separate service instance for each player
  providers: [VideoService],
  templateUrl: './player.component.html',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
}

<!-- without providers, all <video ngxVideo> elements would share one root
     service, and their state would get mixed up -->`,

        errors: `// player.component.ts
import { inject } from '@angular/core';
import { NGX_VIDEO_I18N } from '@erridyum/ngx-video-core';

readonly videoI18n = inject(NGX_VIDEO_I18N);

<!-- player.component.html -->
@if (video.error(); as error) {
  <p role="alert">{{ videoI18n().errors[error.code] }} ({{ error.code }})</p>
}

// retry after an error
protected retry(): void {
  this.video.seek(0);
  void this.video.play();
}`,
      },
    },
    table: {
      caption:
        'All public fields of <code>VideoService</code> — values update in real time',
      columns: {
        parameter: 'Field',
        value: 'Value',
      },
      groups: {
        stateSignals: 'State signals',
        derived: 'Derived values',
        rxjsMirrors: 'RxJS mirrors (Observable)',
      },
    },
    stateLabels: {
      idle: 'idle — the video has not loaded yet',
      playing: 'playing — the video is playing',
      paused: 'paused — the video is paused',
      buffering: 'buffering — the video is waiting for data',
      seeking: 'seeking — the video is seeking',
      ended: 'ended — the video has ended',
      error: 'error — something went wrong',
    },
    secondsSuffix: 's',
    percentSuffix: '%',
    yes: 'yes',
    no: 'no',
  },
};
