import type { Locale } from '../../../../i18n/types/locale.type';

export interface CaptureServiceDemoTableRow {
  readonly method: string;
  readonly options: string;
  readonly behavior: string;
}

export interface CaptureServiceDemoExample {
  readonly title: string;
  readonly text: string;
  readonly code: string;
}

export interface CaptureServiceDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly note: string;
  readonly controls: {
    readonly capturePng: string;
    readonly captureJpeg: string;
    readonly startRecording: string;
    readonly stopRecording: string;
    readonly gif: string;
    readonly gifBusy: string;
  };
  readonly status: {
    readonly recording: string;
    readonly frame: string;
    readonly gif: string;
    readonly clip: string;
  };
  readonly canvasNote: string;
  readonly previews: {
    readonly frame: {
      readonly title: string;
      readonly alt: string;
      readonly empty: string;
    };
    readonly gif: {
      readonly title: string;
      readonly alt: string;
      readonly empty: string;
    };
    readonly clip: {
      readonly title: string;
      readonly empty: string;
    };
    readonly download: string;
  };
  readonly table: {
    readonly title: string;
    readonly columns: {
      readonly method: string;
      readonly options: string;
      readonly behavior: string;
    };
    readonly rows: readonly CaptureServiceDemoTableRow[];
  };
  readonly examples: {
    readonly frame: CaptureServiceDemoExample;
    readonly record: CaptureServiceDemoExample;
    readonly gif: CaptureServiceDemoExample;
  };
}

/** Тексты демо CaptureService на обеих локалях сайта. */
export const CAPTURE_SERVICE_DEMO_COPY: Readonly<
  Record<Locale, CaptureServiceDemoCopy>
> = {
  ru: {
    useCases: [
      'Снять кадр, записать клип или собрать GIF программно.',
      'Получить готовый Blob и распорядиться им в своём коде.',
    ],
    hint: 'Сервис получает нативный <code>HTMLVideoElement</code> и возвращает <code>Blob</code> или объект записи. Воспроизведением управляет <code>VideoService</code>: кнопка Play/Pause вызывает <code>toggle()</code>, а <code>CaptureService</code> только снимает кадры с текущего состояния. Файлы не скачиваются автоматически — ссылки «Скачать» появляются после захвата, и скачивание инициирует демо.',
    note: 'Кнопки ниже — интерфейс демо, а не часть <code>CaptureService</code>. Готовый компонент с кнопками, таймером и лимитом — <code>ClipRecorder</code>.',
    controls: {
      capturePng: 'Кадр PNG',
      captureJpeg: 'Кадр JPEG',
      startRecording: 'Начать запись',
      stopRecording: 'Остановить',
      gif: 'GIF 2 с',
      gifBusy: 'GIF…',
    },
    status: {
      recording: 'запись',
      frame: 'кадр',
      gif: 'GIF',
      clip: 'клип',
    },
    canvasNote:
      'Кадр и GIF снимаются через Canvas: без CORS-заголовков у видео canvas становится «грязным» и отдаёт ошибку <code>canvas-failed</code>, поэтому у элемента стоит <code>crossorigin="anonymous"</code>. Запись идёт через <code>MediaRecorder</code> из <code>video.captureStream()</code>; если видео на паузе, кадры в клипе могут повторяться — это ответственность родителя. GIF — настоящий <code>image/gif</code> с палитрой 3-3-2 и задержкой <code>max(2, round(100 / fps))</code> сотых секунды: 2 секунды при 10 к/с. На сервере методы недоступны и завершаются ошибкой с кодом <code>unsupported</code>.',
    previews: {
      frame: {
        title: 'Кадр',
        alt: 'Кадр',
        empty: 'Нажмите «Кадр PNG» или «Кадр JPEG».',
      },
      gif: {
        title: 'GIF',
        alt: 'GIF',
        empty: 'Нажмите «GIF 2 с» — запись займёт ~2 секунды.',
      },
      clip: {
        title: 'Клип',
        empty: '«Начать запись», затем «Остановить» — клип появится здесь.',
      },
      download: 'Скачать',
    },
    table: {
      title: 'Что умеет сервис',
      columns: {
        method: 'Метод',
        options: 'Опции',
        behavior: 'Поведение',
      },
      rows: [
        {
          method: '<code>captureFrame(video, options)</code>',
          options:
            '<code>type</code> (PNG), <code>quality</code> (0.92), <code>maxWidth</code>, <code>maxHeight</code>',
          behavior:
            'Canvas → <code>Blob</code>; пропорции сохраняются, кадр не увеличивается; без кадра — <code>no-video</code>; элемент не меняется',
        },
        {
          method: '<code>recordClip(video, options)</code>',
          options:
            '<code>mimeType</code>, <code>videoBitsPerSecond</code>, <code>audioBitsPerSecond</code>, <code>timeslice</code>',
          behavior:
            '<code>MediaRecorder</code> из <code>captureStream()</code>; возвращает <code>ClipRecording</code> со <code>state</code>, <code>stop()</code> и <code>cancel()</code>; API проверяется синхронно',
        },
        {
          method: '<code>captureGif(video, options)</code>',
          options:
            '<code>fps</code> (10), <code>duration</code> (3000), <code>width</code> (320), <code>loop</code> (true)',
          behavior:
            'Собственный GIF89a: палитра 3-3-2, LZW и Netscape loop; длительность — от 0,1 до 15 секунд',
        },
        {
          method: 'Ошибки',
          options: '<code>code</code>, <code>cause</code>',
          behavior:
            'Обычный объект <code>CaptureError</code>, как <code>VideoError</code> в <code>core</code>; <code>code</code> — контракт, текст — из словаря <code>NGX_VIDEO_I18N</code>',
        },
        {
          method: 'SSR и CORS',
          options: '—',
          behavior:
            'На сервере — <code>unsupported</code>; без CORS-заголовков canvas «грязный» и отдаёт <code>canvas-failed</code>',
        },
        {
          method: 'Границы',
          options: '—',
          behavior:
            'Сам сервис — только программный API; кнопки на странице написаны в демо-приложении, а не входят в пакет. Без <code>VideoService</code>, автоматического скачивания и хранения результатов.',
        },
      ],
    },
    examples: {
      frame: {
        title: 'Кадр',
        text: '<code>captureFrame</code> получает нативный элемент и возвращает <code>Blob</code>. Кадр снимается с текущего состояния: сервис не вызывает <code>play()</code>, <code>pause()</code> и <code>seek()</code>, а скачивание остаётся за демо.',
        code: `// capture-demo.component.ts
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { CaptureService } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-capture-demo',
  template: \`
    <video #video [src]="src" crossorigin="anonymous" playsinline></video>
    <button type="button" (click)="captureFrame()">Кадр JPEG</button>
  \`,
})
export class CaptureDemoComponent {
  private readonly capture = inject(CaptureService);
  private readonly videoRef =
    viewChild.required<ElementRef<HTMLVideoElement>>('video');

  protected async captureFrame(): Promise<void> {
    // Сервис не вызывает play(), pause() и seek(): кадр — с текущего состояния.
    const blob = await this.capture.captureFrame(
      this.videoRef().nativeElement,
      { type: 'image/jpeg', quality: 0.9, maxWidth: 1280 },
    );

    // Скачивание — задача потребителя, сервис его не запускает.
    const url = URL.createObjectURL(blob);
    console.log(blob.type, blob.size, url);
  }
}`,
      },
      record: {
        title: 'Запись клипа',
        text: '<code>recordClip</code> сразу начинает запись и возвращает <code>ClipRecording</code>. <code>stop()</code> идемпотентен и отдаёт <code>Blob</code> с фактическим MIME, <code>cancel()</code> выбрасывает данные и отклоняет ожидающий <code>stop()</code> с кодом <code>aborted</code>.',
        code: `// capture-demo.component.ts
import { signal } from '@angular/core';
import type { ClipRecording } from '@erridyum/ngx-video-capture';

protected readonly recording = signal<ClipRecording | null>(null);

protected startRecording(): void {
  // API проверяется синхронно: без MediaRecorder или captureStream()
  // прилетит CaptureError с кодом unsupported.
  this.recording.set(
    this.capture.recordClip(this.videoRef().nativeElement, {
      videoBitsPerSecond: 2_500_000,
      timeslice: 1000,
    }),
  );
}

protected async stopRecording(): Promise<void> {
  const recording = this.recording();
  if (!recording) {
    return;
  }

  // recording.state(): recording | stopped | cancelled | error
  const blob = await recording.stop();

  // blob.type — фактический MIME, например video/webm;codecs=vp9,opus.
  const url = URL.createObjectURL(blob);
}

// Отмена выбрасывает данные и останавливает треки:
// ожидающий stop() отклонится с кодом aborted.
// this.recording()?.cancel();`,
      },
      gif: {
        title: 'GIF',
        text: '<code>captureGif</code> снимает кадры с заданным <code>fps</code> в течение <code>duration</code> и кодирует настоящий GIF89a без зависимостей: глобальная палитра 256 цветов 3-3-2, LZW и Netscape loop.',
        code: `// capture-demo.component.ts
protected async captureGif(): Promise<void> {
  // Кадры снимаются 2 секунды с частотой 10 к/с и кодируются
  // собственным GIF89a-энкодером — без внешних зависимостей.
  const blob = await this.capture.captureGif(
    this.videoRef().nativeElement,
    { fps: 10, duration: 2000, width: 320, loop: true },
  );

  // Настоящий image/gif: глобальная палитра 3-3-2, без прозрачности.
  const url = URL.createObjectURL(blob);
  console.log(blob.type, blob.size, url);
}`,
      },
    },
  },
  en: {
    useCases: [
      'Capture a frame, record a clip, or create a GIF programmatically.',
      'Get a ready Blob and use it in your own code.',
    ],
    hint: 'The service receives a native <code>HTMLVideoElement</code> and returns a <code>Blob</code> or a recording object. Playback is controlled by <code>VideoService</code>: the Play/Pause button calls <code>toggle()</code>, while <code>CaptureService</code> only captures frames from the current state. Files are not downloaded automatically — download links appear after a capture, and the demo starts the download.',
    note: 'The buttons below are the demo UI, not part of <code>CaptureService</code>. A ready-made component with buttons, a timer, and a limit is <code>ClipRecorder</code>.',
    controls: {
      capturePng: 'PNG frame',
      captureJpeg: 'JPEG frame',
      startRecording: 'Start recording',
      stopRecording: 'Stop',
      gif: 'GIF 2 s',
      gifBusy: 'GIF…',
    },
    status: {
      recording: 'recording',
      frame: 'frame',
      gif: 'GIF',
      clip: 'clip',
    },
    canvasNote:
      'Frames and GIFs are captured through Canvas: without CORS headers on the video, the canvas becomes tainted and returns the <code>canvas-failed</code> error, so the element has <code>crossorigin="anonymous"</code>. Recording goes through <code>MediaRecorder</code> from <code>video.captureStream()</code>; if the video is paused, frames in the clip may repeat — that is the parent\'s responsibility. The GIF is a real <code>image/gif</code> with a 3-3-2 palette and a delay of <code>max(2, round(100 / fps))</code> hundredths of a second: 2 seconds at 10 fps. On the server, the methods are unavailable and fail with code <code>unsupported</code>.',
    previews: {
      frame: {
        title: 'Frame',
        alt: 'Frame',
        empty: 'Click "PNG frame" or "JPEG frame".',
      },
      gif: {
        title: 'GIF',
        alt: 'GIF',
        empty: 'Click "GIF 2 s" — recording takes about 2 seconds.',
      },
      clip: {
        title: 'Clip',
        empty: '"Start recording", then "Stop" — the clip appears here.',
      },
      download: 'Download',
    },
    table: {
      title: 'What the service can do',
      columns: {
        method: 'Method',
        options: 'Options',
        behavior: 'Behavior',
      },
      rows: [
        {
          method: '<code>captureFrame(video, options)</code>',
          options:
            '<code>type</code> (PNG), <code>quality</code> (0.92), <code>maxWidth</code>, <code>maxHeight</code>',
          behavior:
            'Canvas → <code>Blob</code>; the aspect ratio is preserved and the frame is not upscaled; with no frame — <code>no-video</code>; the element is not modified',
        },
        {
          method: '<code>recordClip(video, options)</code>',
          options:
            '<code>mimeType</code>, <code>videoBitsPerSecond</code>, <code>audioBitsPerSecond</code>, <code>timeslice</code>',
          behavior:
            '<code>MediaRecorder</code> from <code>captureStream()</code>; returns a <code>ClipRecording</code> with <code>state</code>, <code>stop()</code>, and <code>cancel()</code>; the API is checked synchronously',
        },
        {
          method: '<code>captureGif(video, options)</code>',
          options:
            '<code>fps</code> (10), <code>duration</code> (3000), <code>width</code> (320), <code>loop</code> (true)',
          behavior:
            'A custom GIF89a: 3-3-2 palette, LZW, and Netscape loop; duration is 0.1–15 seconds',
        },
        {
          method: 'Errors',
          options: '<code>code</code>, <code>cause</code>',
          behavior:
            'A plain <code>CaptureError</code> object, like <code>VideoError</code> in <code>core</code>; <code>code</code> is the contract, the text comes from the <code>NGX_VIDEO_I18N</code> dictionary',
        },
        {
          method: 'SSR and CORS',
          options: '—',
          behavior:
            'On the server — <code>unsupported</code>; without CORS headers the canvas is tainted and returns <code>canvas-failed</code>',
        },
        {
          method: 'Limitations',
          options: '—',
          behavior:
            'The service itself is a programmatic API only; the buttons on the page are written in the demo app, not shipped in the package. No <code>VideoService</code>, auto-download, or result storage.',
        },
      ],
    },
    examples: {
      frame: {
        title: 'Frame',
        text: '<code>captureFrame</code> receives the native element and returns a <code>Blob</code>. The frame is captured from the current state: the service does not call <code>play()</code>, <code>pause()</code>, or <code>seek()</code>, and downloading is up to the demo.',
        code: `// capture-demo.component.ts
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { CaptureService } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-capture-demo',
  template: \`
    <video #video [src]="src" crossorigin="anonymous" playsinline></video>
    <button type="button" (click)="captureFrame()">JPEG frame</button>
  \`,
})
export class CaptureDemoComponent {
  private readonly capture = inject(CaptureService);
  private readonly videoRef =
    viewChild.required<ElementRef<HTMLVideoElement>>('video');

  protected async captureFrame(): Promise<void> {
    // The service does not call play(), pause(), or seek(): the frame comes from the current state.
    const blob = await this.capture.captureFrame(
      this.videoRef().nativeElement,
      { type: 'image/jpeg', quality: 0.9, maxWidth: 1280 },
    );

    // Downloading is the consumer's job; the service does not start it.
    const url = URL.createObjectURL(blob);
    console.log(blob.type, blob.size, url);
  }
}`,
      },
      record: {
        title: 'Clip recording',
        text: '<code>recordClip</code> starts recording immediately and returns a <code>ClipRecording</code>. <code>stop()</code> is idempotent and returns a <code>Blob</code> with the actual MIME type; <code>cancel()</code> discards the data and rejects a pending <code>stop()</code> with code <code>aborted</code>.',
        code: `// capture-demo.component.ts
import { signal } from '@angular/core';
import type { ClipRecording } from '@erridyum/ngx-video-capture';

protected readonly recording = signal<ClipRecording | null>(null);

protected startRecording(): void {
  // The API is checked synchronously: without MediaRecorder or captureStream(),
  // a CaptureError with code unsupported is thrown.
  this.recording.set(
    this.capture.recordClip(this.videoRef().nativeElement, {
      videoBitsPerSecond: 2_500_000,
      timeslice: 1000,
    }),
  );
}

protected async stopRecording(): Promise<void> {
  const recording = this.recording();
  if (!recording) {
    return;
  }

  // recording.state(): recording | stopped | cancelled | error
  const blob = await recording.stop();

  // blob.type is the actual MIME type, for example video/webm;codecs=vp9,opus.
  const url = URL.createObjectURL(blob);
}

// Cancelling discards the data and stops the tracks:
// a pending stop() rejects with code aborted.
// this.recording()?.cancel();`,
      },
      gif: {
        title: 'GIF',
        text: '<code>captureGif</code> captures frames at the given <code>fps</code> for <code>duration</code> and encodes a real GIF89a with no dependencies: a global 256-color 3-3-2 palette, LZW, and the Netscape loop.',
        code: `// capture-demo.component.ts
protected async captureGif(): Promise<void> {
  // Frames are captured for 2 seconds at 10 fps and encoded
  // with its own GIF89a encoder — no external dependencies.
  const blob = await this.capture.captureGif(
    this.videoRef().nativeElement,
    { fps: 10, duration: 2000, width: 320, loop: true },
  );

  // A real image/gif: global 3-3-2 palette, no transparency.
  const url = URL.createObjectURL(blob);
  console.log(blob.type, blob.size, url);
}`,
      },
    },
  },
};
