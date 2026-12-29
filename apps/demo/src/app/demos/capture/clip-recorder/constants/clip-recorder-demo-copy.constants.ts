import type { Locale } from '../../../../i18n/types/locale.type';

export interface ClipRecorderDemoTableRow {
  readonly what: string;
  readonly how: string;
}

export interface ClipRecorderDemoExample {
  readonly title: string;
  readonly text: string;
  readonly code: string;
}

export interface ClipRecorderDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly controls: {
    readonly limitGroupLabel: string;
    readonly secondsSuffix: string;
  };
  readonly states: {
    readonly error: string;
    readonly recording: string;
    readonly ready: string;
    readonly waiting: string;
  };
  readonly status: {
    readonly state: string;
    readonly mime: string;
    readonly size: string;
    readonly duration: string;
    readonly file: string;
  };
  readonly note: string;
  readonly preview: {
    readonly title: string;
    readonly empty: string;
    readonly download: string;
  };
  readonly table: {
    readonly title: string;
    readonly columns: {
      readonly what: string;
      readonly how: string;
    };
    readonly rows: readonly ClipRecorderDemoTableRow[];
  };
  readonly examples: {
    readonly basic: ClipRecorderDemoExample;
    readonly maxDuration: ClipRecorderDemoExample;
    readonly errors: ClipRecorderDemoExample;
  };
}

/** Тексты демо ClipRecorder на обеих локалях сайта. */
export const CLIP_RECORDER_DEMO_COPY: Readonly<
  Record<Locale, ClipRecorderDemoCopy>
> = {
  ru: {
    useCases: [
      'Дать пользователю записать фрагмент видео.',
      'Ограничить длину клипа и показать таймер.',
    ],
    hint: 'Запись выполняет <code>CaptureService.recordClip()</code>: компонент передаёт ему нативный <code>HTMLVideoElement</code> и настройки, получает <code>ClipRecording</code>, владеет им и отдаёт готовый <code>Blob</code> через <code>recordStop</code>. Воспроизведением управляет <code>VideoService</code> — кнопка Play/Pause вызывает <code>toggle()</code>, а компонент не трогает <code>play()</code>, <code>pause()</code> и <code>seek()</code>. Файл скачивает демо, а не компонент.',
    controls: {
      limitGroupLabel: 'Лимит записи',
      secondsSuffix: 'с',
    },
    states: {
      error: 'ошибка',
      recording: 'запись',
      ready: 'клип готов',
      waiting: 'ожидание',
    },
    status: {
      state: 'состояние',
      mime: 'MIME',
      size: 'размер',
      duration: 'длительность',
      file: 'файл',
    },
    note: 'При загрузке страницы запись не начинается и скачиваний нет — только по клику. Выберите лимит, нажмите «Начать запись» и проверьте таймер: по достижении <code>maxDuration</code> компонент остановится сам. Кнопка «Остановить» доступна, пока идёт запись, даже если включён <code>disabled</code>; после стопа или ошибки старт снова доступен. Видео зациклено, чтобы запись не обрывалась на конце короткого ролика. Предпросмотр и ручная ссылка ниже используют один и тот же <code>Blob</code>: object URL создаёт демо и освобождает его в <code>DestroyRef</code>.',
    preview: {
      title: 'Последний клип',
      empty:
        'Нажмите «Начать запись», затем «Остановить» — клип появится здесь.',
      download: 'Скачать',
    },
    table: {
      title: 'Что умеет компонент',
      columns: {
        what: 'Что',
        how: 'Как',
      },
      rows: [
        {
          what: 'Inputs',
          how: '<code>video</code>, <code>maxDuration</code>, <code>mimeType</code>, <code>videoBitsPerSecond</code>, <code>audioBitsPerSecond</code>, <code>timeslice</code>, <code>disabled</code>, <code>customClass</code>, <code>ariaLabel</code>, <code>indicatorTemplate</code>',
        },
        {
          what: 'Outputs',
          how: '<code>recordStart</code> (запись началась), <code>recordStop</code> (<code>Blob</code> с фактическим MIME), <code>recordError</code> (<code>CaptureError</code>)',
        },
        {
          what: 'Старт и стоп',
          how: '<code>CaptureService.recordClip(video, options)</code>; пока идёт запись, старт <code>disabled</code>, повторные клики игнорируются. «Остановить» вызывает <code>ClipRecording.stop()</code> и доступна даже при <code>disabled = true</code>',
        },
        {
          what: 'Таймер и лимит',
          how: '<code>00:00</code> в ожидании, обновление каждые 250 мс, после стопа — фактическая длительность. По <code>maxDuration</code> авто-стоп; лимит фиксируется на момент старта, <code>0</code> — без ограничения',
        },
        {
          what: 'Ошибки',
          how: '<code>recordError</code> с <code>CaptureError</code>; чужое исключение → <code>recording-failed</code> с <code>cause</code>; состояние <code>error</code> обрабатывается без ожидания клика, исключение наружу не пробрасывается',
        },
        {
          what: 'Плеер и файлы',
          how: 'Не управляет: <code>play()</code>, <code>pause()</code>, <code>seek()</code> и <code>VideoService</code> — не его зона; не скачивает файлы и не хранит историю — скачивание делает демо',
        },
        {
          what: 'SSR',
          how: 'Нет <code>window</code>, <code>document</code> и <code>MediaRecorder</code> на верхнем уровне; <code>setInterval</code> создаётся только в обработчике клика',
        },
      ],
    },
    examples: {
      basic: {
        title: 'Базовое использование',
        text: 'Компонент получает нативный элемент через <code>viewChild</code>, сам вызывает <code>CaptureService.recordClip()</code> по клику и отдаёт готовый <code>Blob</code> в <code>recordStop</code>. Плеером управляет <code>VideoService</code> — компонент лишь передаёт нативный элемент видео в сервис захвата.',
        code: `// player.component.ts
import { Component, ElementRef, computed, viewChild } from '@angular/core';
import { VideoDirective } from '@erridyum/ngx-video-core';
import { ClipRecorderComponent } from '@erridyum/ngx-video-capture';
import type { CaptureError } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, ClipRecorderComponent],
  template: \`
    <video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>
    <ngx-clip-recorder
      [video]="videoElement()"
      (recordStart)="onRecordStart()"
      (recordStop)="onRecordStop($event)"
      (recordError)="onError($event)"
    />
  \`,
})
export class PlayerComponent {
  private readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('video');

  // Пока нативного элемента нет, компонент получает null и старт заблокирован.
  protected readonly videoElement = computed(
    () => this.videoRef()?.nativeElement ?? null,
  );

  protected onRecordStart(): void {
    // ClipRecording уже создан, запись идёт, таймер запущен.
  }

  protected onRecordStop(blob: Blob): void {
    // blob.type — фактический MIME; скачивание и предпросмотр — задача потребителя.
    console.log(blob.type, blob.size);
  }

  protected onError(error: CaptureError): void {
    console.warn(error.code, error.cause);
  }
}`,
      },
      maxDuration: {
        title: 'maxDuration и таймер',
        text: '<code>maxDuration</code> задаёт лимит в секундах: по его достижении компонент останавливает запись сам, а <code>recordStop</code> приходит один раз. Лимит фиксируется на момент старта; <code>0</code> отключает ограничение.',
        code: `<!-- 5 секунд; 0 — без ограничения, максимум — 3600 -->
<ngx-clip-recorder [video]="videoElement()" [maxDuration]="5" />

// Таймер обновляется каждые 250 мс и начинает с 00:00.
// По достижении лимита компонент сам вызывает stop():
// recordStop придёт один раз, таймер зафиксируется.
//
// Лимит фиксируется на момент старта: изменение Input
// во время записи не меняет текущий лимит.
//
// Некорректное значение заменяется на 30,
// отрицательное — на 0, больше 3600 — на 3600.`,
      },
      errors: {
        title: 'Ошибки и SSR',
        text: 'Ошибки приходят в <code>recordError</code> обычным <code>CaptureError</code>; чужое исключение оборачивается в <code>recording-failed</code>. На сервере компонент рендерится без DOM: <code>setInterval</code> появляется только в обработчике клика.',
        code: `// player.component.ts
import type { CaptureError } from '@erridyum/ngx-video-capture';

protected onError(error: CaptureError): void {
  // code: unsupported | recording-failed | aborted.
  // Чужое исключение компонент оборачивает в recording-failed с cause.
  console.warn(error.code, error.cause);
}

// Если ClipRecording.state() перешла в error во время записи,
// компонент останавливает таймер и эмитит recordError без клика.
//
// SSR: на верхнем уровне модуля нет window, document и MediaRecorder;
// setInterval создаётся только в обработчике клика, поэтому
// создание компонента на сервере не падает.`,
      },
    },
  },
  en: {
    useCases: [
      'Let users record a clip.',
      'Limit the clip length and show a timer.',
    ],
    hint: 'Recording is performed by <code>CaptureService.recordClip()</code>: the component passes it the native <code>HTMLVideoElement</code> and settings, receives a <code>ClipRecording</code>, owns it, and hands the ready <code>Blob</code> out through <code>recordStop</code>. Playback is controlled by <code>VideoService</code> — the Play/Pause button calls <code>toggle()</code>, and the component does not touch <code>play()</code>, <code>pause()</code>, or <code>seek()</code>. The demo downloads the file, not the component.',
    controls: {
      limitGroupLabel: 'Recording limit',
      secondsSuffix: 's',
    },
    states: {
      error: 'error',
      recording: 'recording',
      ready: 'clip ready',
      waiting: 'waiting',
    },
    status: {
      state: 'state',
      mime: 'MIME',
      size: 'size',
      duration: 'duration',
      file: 'file',
    },
    note: 'When the page loads, no recording starts and there are no downloads — only on click. Pick a limit, press "Start recording", and watch the timer: when <code>maxDuration</code> is reached, the component stops by itself. The "Stop" button is available while recording, even when <code>disabled</code> is set; after a stop or an error, start is available again. The video is looped so that recording does not break at the end of a short clip. The preview and the manual link below use the same <code>Blob</code>: the demo creates the object URL and releases it in <code>DestroyRef</code>.',
    preview: {
      title: 'Last clip',
      empty: '"Start recording", then "Stop" — the clip appears here.',
      download: 'Download',
    },
    table: {
      title: 'What the component can do',
      columns: {
        what: 'What',
        how: 'How',
      },
      rows: [
        {
          what: 'Inputs',
          how: '<code>video</code>, <code>maxDuration</code>, <code>mimeType</code>, <code>videoBitsPerSecond</code>, <code>audioBitsPerSecond</code>, <code>timeslice</code>, <code>disabled</code>, <code>customClass</code>, <code>ariaLabel</code>, <code>indicatorTemplate</code>',
        },
        {
          what: 'Outputs',
          how: '<code>recordStart</code> (recording started), <code>recordStop</code> (a <code>Blob</code> with the actual MIME type), <code>recordError</code> (<code>CaptureError</code>)',
        },
        {
          what: 'Start and stop',
          how: '<code>CaptureService.recordClip(video, options)</code>; while recording is in progress, start is <code>disabled</code> and repeated clicks are ignored. "Stop" calls <code>ClipRecording.stop()</code> and is available even with <code>disabled = true</code>',
        },
        {
          what: 'Timer and limit',
          how: '<code>00:00</code> while waiting, updates every 250 ms, after a stop — the actual duration. Auto-stop at <code>maxDuration</code>; the limit is fixed at the moment of start, <code>0</code> means no limit',
        },
        {
          what: 'Errors',
          how: '<code>recordError</code> with a <code>CaptureError</code>; a foreign exception → <code>recording-failed</code> with <code>cause</code>; the <code>error</code> state is handled without waiting for a click, and the exception is not propagated outside',
        },
        {
          what: 'Player and files',
          how: 'Does not control the player: <code>play()</code>, <code>pause()</code>, <code>seek()</code>, and <code>VideoService</code> are out of scope; it does not download files or keep a history — the demo handles downloading',
        },
        {
          what: 'SSR',
          how: 'No <code>window</code>, <code>document</code>, or <code>MediaRecorder</code> at the top level; <code>setInterval</code> is created only in the click handler',
        },
      ],
    },
    examples: {
      basic: {
        title: 'Basic usage',
        text: 'The component receives the native element through <code>viewChild</code>, calls <code>CaptureService.recordClip()</code> itself on click, and passes the ready <code>Blob</code> out through <code>recordStop</code>. The player is controlled by <code>VideoService</code> — the component only passes the native video element to the capture service.',
        code: `// player.component.ts
import { Component, ElementRef, computed, viewChild } from '@angular/core';
import { VideoDirective } from '@erridyum/ngx-video-core';
import { ClipRecorderComponent } from '@erridyum/ngx-video-capture';
import type { CaptureError } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, ClipRecorderComponent],
  template: \`
    <video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>
    <ngx-clip-recorder
      [video]="videoElement()"
      (recordStart)="onRecordStart()"
      (recordStop)="onRecordStop($event)"
      (recordError)="onError($event)"
    />
  \`,
})
export class PlayerComponent {
  private readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('video');

  // No native element yet: the component receives null and start is blocked.
  protected readonly videoElement = computed(
    () => this.videoRef()?.nativeElement ?? null,
  );

  protected onRecordStart(): void {
    // ClipRecording is created, recording is in progress, and the timer is running.
  }

  protected onRecordStop(blob: Blob): void {
    // blob.type is the actual MIME type; downloading and preview are the consumer's job.
    console.log(blob.type, blob.size);
  }

  protected onError(error: CaptureError): void {
    console.warn(error.code, error.cause);
  }
}`,
      },
      maxDuration: {
        title: 'maxDuration and the timer',
        text: '<code>maxDuration</code> sets the limit in seconds: when it is reached, the component stops recording itself, and <code>recordStop</code> arrives once. The limit is fixed at the moment of start; <code>0</code> disables the limit.',
        code: `<!-- 5 seconds; 0 — no limit, maximum — 3600 -->
<ngx-clip-recorder [video]="videoElement()" [maxDuration]="5" />

// The timer updates every 250 ms and starts at 00:00.
// When the limit is reached, the component calls stop() itself:
// recordStop arrives once and the timer freezes.
//
// The limit is fixed at the moment of start: changing the Input
// during recording does not change the current limit.
//
// An invalid value is replaced with 30,
// a negative one with 0, and a value above 3600 with 3600.`,
      },
      errors: {
        title: 'Errors and SSR',
        text: 'Errors arrive in <code>recordError</code> as a regular <code>CaptureError</code>; a foreign exception is wrapped in <code>recording-failed</code>. On the server the component renders without a DOM: <code>setInterval</code> appears only in the click handler.',
        code: `// player.component.ts
import type { CaptureError } from '@erridyum/ngx-video-capture';

protected onError(error: CaptureError): void {
  // code: unsupported | recording-failed | aborted.
  // The component wraps a foreign exception in recording-failed with cause.
  console.warn(error.code, error.cause);
}

// If ClipRecording.state() switches to error during recording,
// the component stops the timer and emits recordError without a click.
//
// SSR: there is no window, document, or MediaRecorder at the module top level;
// setInterval is created only in the click handler, so
// creating the component on the server does not crash.`,
      },
    },
  },
};
