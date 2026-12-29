import type { Locale } from '../../../../i18n/types/locale.type';
import type { ShotThemeId } from '../types/shot-theme-id.type';

export interface ScreenshotButtonDemoTableRow {
  readonly what: string;
  readonly how: string;
}

export interface ScreenshotButtonDemoExample {
  readonly title: string;
  readonly text: string;
  readonly code: string;
}

export interface ScreenshotButtonDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly controls: {
    readonly frameTypeGroup: string;
    readonly autoDownload: string;
    readonly fileName: string;
  };
  readonly states: {
    readonly error: string;
    readonly captured: string;
    readonly waiting: string;
  };
  readonly status: {
    readonly state: string;
    readonly mime: string;
    readonly size: string;
    readonly file: string;
  };
  readonly note: string;
  readonly themes: Readonly<Record<ShotThemeId, string>>;
  readonly styling: {
    readonly title: string;
    readonly note: string;
    readonly groupLabel: string;
  };
  readonly preview: {
    readonly title: string;
    readonly altPrefix: string;
    readonly empty: string;
    readonly download: string;
  };
  readonly table: {
    readonly title: string;
    readonly columns: {
      readonly what: string;
      readonly how: string;
    };
    readonly rows: readonly ScreenshotButtonDemoTableRow[];
  };
  readonly examples: {
    readonly basic: ScreenshotButtonDemoExample;
    readonly options: ScreenshotButtonDemoExample;
    readonly errors: ScreenshotButtonDemoExample;
    readonly styling: ScreenshotButtonDemoExample;
  };
}

/** Тексты демо ScreenshotButton на обеих локалях сайта. */
export const SCREENSHOT_BUTTON_DEMO_COPY: Readonly<
  Record<Locale, ScreenshotButtonDemoCopy>
> = {
  ru: {
    useCases: [
      'Дать пользователю кнопку, которая делает снимок текущего кадра.',
      'Скачать готовый снимок файлом.',
    ],
    hint: 'Захват выполняет <code>CaptureService</code>: кнопка передаёт ему нативный <code>HTMLVideoElement</code> и настройки кадра, а получает готовый <code>Blob</code>. Воспроизведением управляет <code>VideoService</code> — кнопка не вызывает <code>play()</code>, <code>pause()</code> и <code>seek()</code>. Скачивание инициируется только кликом: при включённом <code>download</code> файл сохраняется сразу, при выключенном остаётся ручная ссылка ниже.',
    controls: {
      frameTypeGroup: 'Тип кадра',
      autoDownload: 'Скачивать автоматически',
      fileName: 'Имя файла',
    },
    states: {
      error: 'ошибка',
      captured: 'кадр получен',
      waiting: 'ожидание',
    },
    status: {
      state: 'состояние',
      mime: 'MIME',
      size: 'размер',
      file: 'файл',
    },
    note: 'При загрузке страницы скачиваний нет — только по клику по кнопке камеры. Предпросмотр и ручная ссылка используют один и тот же <code>Blob</code>: object URL создаётся в демо и освобождается в <code>DestroyRef</code>. Кнопка блокируется на время захвата (<code>aria-busy="true"</code>), а после ошибки снова активна. Без CORS-заголовков у видео Canvas становится «грязным» и отдаёт <code>canvas-failed</code>, поэтому у элемента стоит <code>crossorigin="anonymous"</code>.',
    themes: {
      default: 'По умолчанию',
      emerald: 'Изумрудная',
      compact: 'Компактная',
    },
    styling: {
      title: 'Стилизация кнопки',
      note: 'Вид задают CSS-переменные <code>--ngx-screenshot-*</code> с дефолтами в <code>:host</code>, а <code>customClass</code> вешает класс на хост <code>&lt;ngx-screenshot-button&gt;</code> — без <code>::ng-deep</code>. Переключите пресет: кнопка на видео изменится сразу.',
      groupLabel: 'Пресет стилей кнопки',
    },
    preview: {
      title: 'Последний кадр',
      altPrefix: 'Последний кадр',
      empty: 'Нажмите кнопку камеры на видео — кадр появится здесь.',
      download: 'Скачать',
    },
    table: {
      title: 'Что умеет кнопка',
      columns: {
        what: 'Что',
        how: 'Как',
      },
      rows: [
        {
          what: 'Inputs',
          how: '<code>video</code>, <code>type</code>, <code>quality</code>, <code>maxWidth</code>, <code>maxHeight</code>, <code>fileName</code>, <code>download</code>, <code>disabled</code>, <code>customClass</code>, <code>ariaLabel</code>, <code>iconTemplate</code>',
        },
        {
          what: 'Захват',
          how: '<code>CaptureService.captureFrame(video, options)</code>; кнопка не рисует Canvas и не читает пиксели',
        },
        {
          what: 'Output <code>capture</code>',
          how: 'Готовый <code>Blob</code>; скачивание при <code>download = true</code> запускается после Output',
        },
        {
          what: 'Скачивание',
          how: 'Временная ссылка <code>&lt;a download&gt;</code>, object URL освобождается после клика; только по клику, не при инициализации',
        },
        {
          what: 'Имя файла',
          how: '<code>buildFileName(fileName, type)</code>: trim, fallback <code>screenshot</code>, срезание старого расширения и <code>.png</code>/<code>.jpg</code>/<code>.webp</code> по MIME',
        },
        {
          what: 'Ошибки',
          how: 'Output <code>captureError</code> с <code>CaptureError</code>; чужое исключение → <code>canvas-failed</code> с <code>cause</code>; кнопка снова активна, исключение не пробрасывается',
        },
        {
          what: 'Плеер',
          how: 'Не управляет: <code>play()</code>, <code>pause()</code>, <code>seek()</code> и <code>VideoService</code> — не его зона',
        },
        {
          what: 'SSR',
          how: 'Нет <code>window</code>, <code>document</code> и <code>MediaRecorder</code> на верхнем уровне; <code>document</code> — только в обработчике клика',
        },
      ],
    },
    examples: {
      basic: {
        title: 'Базовое использование',
        text: 'Компонент получает нативный элемент через <code>viewChild</code>, сам вызывает <code>CaptureService</code> по клику и по умолчанию скачивает готовый <code>Blob</code>. Плеером управляет <code>VideoService</code> — кнопка лишь передаёт нативный элемент видео в сервис захвата.',
        code: `// player.component.ts
import { Component, ElementRef, computed, viewChild } from '@angular/core';
import { VideoDirective } from '@erridyum/ngx-video-core';
import { ScreenshotButtonComponent } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, ScreenshotButtonComponent],
  template: \`
    <video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>
    <ngx-screenshot-button [video]="videoElement()" (capture)="onCapture($event)" />
  \`,
})
export class PlayerComponent {
  private readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('video');

  // Пока нативного элемента нет, компонент получает null и отключён.
  protected readonly videoElement = computed(
    () => this.videoRef()?.nativeElement ?? null,
  );

  protected onCapture(blob: Blob): void {
    // Blob готов; скачивание по умолчанию запускается после этого Output.
    console.log(blob.type, blob.size);
  }
}`,
      },
      options: {
        title: 'Опции, имя файла и скачивание',
        text: '<code>type</code>, <code>quality</code> и лимиты размеров уходят в <code>captureFrame()</code>. Расширение файла компонент добавляет сам по MIME; при <code>download = false</code> он ничего не скачивает и оставляет <code>Blob</code> потребителю.',
        code: `<!-- player.component.html -->
<ngx-screenshot-button
  [video]="videoElement()"
  type="image/jpeg"
  [quality]="0.9"
  [maxWidth]="1280"
  [maxHeight]="720"
  fileName="frame"
  [download]="false"
  (capture)="openPreview($event)"
  (captureError)="onError($event)"
/>

// player.component.ts
protected openPreview(blob: Blob): void {
  // download = false: компонент ничего не скачивает.
  // Ссылку <a download> и object URL готовит потребитель.
  this.previewUrl.set(URL.createObjectURL(blob));
}

// fileName="frame" + type="image/jpeg" → frame.jpg
// Существующее расширение (.png/.jpg/.jpeg/.webp) срезается и заменяется.`,
      },
      errors: {
        title: 'Ошибки и SSR',
        text: 'Ошибки приходят в <code>captureError</code> обычным <code>CaptureError</code>; чужое исключение оборачивается в <code>canvas-failed</code>. На сервере компонент рендерится без DOM: <code>document</code> появляется только в обработчике клика.',
        code: `// player.component.ts
import type { CaptureError } from '@erridyum/ngx-video-capture';

protected onError(error: CaptureError): void {
  // code — контракт: unsupported | no-video | canvas-failed.
  // Чужое исключение компонент сам оборачивает в canvas-failed с cause.
  console.warn(error.code, error.cause);
}

// SSR: на верхнем уровне модуля нет window, document и MediaRecorder.
// document используется только в обработчике клика — при создании
// временной ссылки <a download>, поэтому серверный рендер безопасен.`,
      },
      styling: {
        title: 'Стилизация через customClass',
        text: '<code>customClass</code> вешает классы на хост <code>&lt;ngx-screenshot-button&gt;</code>, поэтому обычные scoped-стили потребителя переопределяют <code>--ngx-screenshot-*</code> и задают собственные хост-стили вроде <code>box-shadow</code>. Классы из <code>class="..."</code> при этом сохраняются.',
        code: `<!-- player.component.html -->
<ngx-screenshot-button
  customClass="shot shot--emerald"
  [video]="videoElement()"
/>

/* player.component.scss — scoped-стили без ::ng-deep */
.shot {
  --ngx-screenshot-size: 48px;
  --ngx-screenshot-focus-color: #fbbf24;
  /* Хост повторяет скругление кнопки — иначе box-shadow рисует квадрат. */
  border-radius: var(--ngx-screenshot-border-radius);
}

.shot--emerald {
  --ngx-screenshot-bg: #065f46;
  --ngx-screenshot-hover-bg: #047857;
  --ngx-screenshot-color: #ecfdf5;
  --ngx-screenshot-border-radius: 12px;
  box-shadow: 0 6px 16px rgba(4, 120, 87, 0.4);
}

// customClass вешает классы на хост <ngx-screenshot-button>,
// CSS-переменные наследуются внутренней кнопке.
// Классы из class="..." customClass не затирает.`,
      },
    },
  },
  en: {
    useCases: [
      'Give users a button that captures the current frame.',
      'Download the captured image as a file.',
    ],
    hint: 'Capture is performed by <code>CaptureService</code>: the button passes it the native <code>HTMLVideoElement</code> and frame settings, and receives a ready <code>Blob</code>. Playback is controlled by <code>VideoService</code> — the button does not call <code>play()</code>, <code>pause()</code>, or <code>seek()</code>. Downloading starts only on click: with <code>download</code> enabled the file is saved immediately, with it disabled the manual link below remains.',
    controls: {
      frameTypeGroup: 'Frame type',
      autoDownload: 'Download automatically',
      fileName: 'File name',
    },
    states: {
      error: 'error',
      captured: 'frame captured',
      waiting: 'waiting',
    },
    status: {
      state: 'state',
      mime: 'MIME',
      size: 'size',
      file: 'file',
    },
    note: 'There are no downloads when the page loads — only on a click of the camera button. The preview and the manual link use the same <code>Blob</code>: the object URL is created in the demo and released in <code>DestroyRef</code>. The button is locked while a capture is in progress (<code>aria-busy="true"</code>) and becomes active again after an error. Without CORS headers on the video, Canvas becomes tainted and returns <code>canvas-failed</code>, so the element has <code>crossorigin="anonymous"</code>.',
    themes: {
      default: 'Default',
      emerald: 'Emerald',
      compact: 'Compact',
    },
    styling: {
      title: 'Button styling',
      note: 'The look is defined by the <code>--ngx-screenshot-*</code> CSS variables with defaults in <code>:host</code>, and <code>customClass</code> applies a class to the <code>&lt;ngx-screenshot-button&gt;</code> host — no <code>::ng-deep</code>. Switch the preset: the button on the video changes immediately.',
      groupLabel: 'Button style preset',
    },
    preview: {
      title: 'Last frame',
      altPrefix: 'Last frame',
      empty: 'Click the camera button on the video — the frame appears here.',
      download: 'Download',
    },
    table: {
      title: 'What the button can do',
      columns: {
        what: 'What',
        how: 'How',
      },
      rows: [
        {
          what: 'Inputs',
          how: '<code>video</code>, <code>type</code>, <code>quality</code>, <code>maxWidth</code>, <code>maxHeight</code>, <code>fileName</code>, <code>download</code>, <code>disabled</code>, <code>customClass</code>, <code>ariaLabel</code>, <code>iconTemplate</code>',
        },
        {
          what: 'Capture',
          how: '<code>CaptureService.captureFrame(video, options)</code>; the button does not draw on Canvas and does not read pixels',
        },
        {
          what: 'Output <code>capture</code>',
          how: 'A ready <code>Blob</code>; the download with <code>download = true</code> starts after this output',
        },
        {
          what: 'Download',
          how: 'A temporary <code>&lt;a download&gt;</code> link; the object URL is released after the click; only on click, not on initialization',
        },
        {
          what: 'File name',
          how: '<code>buildFileName(fileName, type)</code>: trim, <code>screenshot</code> fallback, stripping the old extension and adding <code>.png</code>/<code>.jpg</code>/<code>.webp</code> by MIME',
        },
        {
          what: 'Errors',
          how: 'The <code>captureError</code> output with a <code>CaptureError</code>; a foreign exception → <code>canvas-failed</code> with <code>cause</code>; the button is active again, the exception is not rethrown',
        },
        {
          what: 'Player',
          how: 'Does not control the player: <code>play()</code>, <code>pause()</code>, <code>seek()</code>, and <code>VideoService</code> are out of scope',
        },
        {
          what: 'SSR',
          how: 'No <code>window</code>, <code>document</code>, or <code>MediaRecorder</code> at the top level; <code>document</code> is used only in the click handler',
        },
      ],
    },
    examples: {
      basic: {
        title: 'Basic usage',
        text: 'The component receives the native element through <code>viewChild</code>, calls <code>CaptureService</code> itself on click, and downloads the ready <code>Blob</code> by default. The player is controlled by <code>VideoService</code> — the button only passes the native video element to the capture service.',
        code: `// player.component.ts
import { Component, ElementRef, computed, viewChild } from '@angular/core';
import { VideoDirective } from '@erridyum/ngx-video-core';
import { ScreenshotButtonComponent } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, ScreenshotButtonComponent],
  template: \`
    <video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>
    <ngx-screenshot-button [video]="videoElement()" (capture)="onCapture($event)" />
  \`,
})
export class PlayerComponent {
  private readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('video');

  // No native element yet: the component receives null and is disabled.
  protected readonly videoElement = computed(
    () => this.videoRef()?.nativeElement ?? null,
  );

  protected onCapture(blob: Blob): void {
    // The Blob is ready; the default download starts right after this output.
    console.log(blob.type, blob.size);
  }
}`,
      },
      options: {
        title: 'Options, file name, and download',
        text: '<code>type</code>, <code>quality</code>, and size limits are passed to <code>captureFrame()</code>. The component adds the file extension itself based on MIME; with <code>download = false</code> it downloads nothing and leaves the <code>Blob</code> to the consumer.',
        code: `<!-- player.component.html -->
<ngx-screenshot-button
  [video]="videoElement()"
  type="image/jpeg"
  [quality]="0.9"
  [maxWidth]="1280"
  [maxHeight]="720"
  fileName="frame"
  [download]="false"
  (capture)="openPreview($event)"
  (captureError)="onError($event)"
/>

// player.component.ts
protected openPreview(blob: Blob): void {
  // download = false: the component downloads nothing.
  // The consumer prepares the <a download> link and the object URL.
  this.previewUrl.set(URL.createObjectURL(blob));
}

// fileName="frame" + type="image/jpeg" → frame.jpg
// An existing extension (.png/.jpg/.jpeg/.webp) is stripped and replaced.`,
      },
      errors: {
        title: 'Errors and SSR',
        text: 'Errors arrive in <code>captureError</code> as a regular <code>CaptureError</code>; a foreign exception is wrapped in <code>canvas-failed</code>. On the server the component renders without a DOM: <code>document</code> appears only in the click handler.',
        code: `// player.component.ts
import type { CaptureError } from '@erridyum/ngx-video-capture';

protected onError(error: CaptureError): void {
  // code is the contract: unsupported | no-video | canvas-failed.
  // The component wraps a foreign exception in canvas-failed with cause.
  console.warn(error.code, error.cause);
}

// SSR: there is no window, document, or MediaRecorder at the module top
// level. document is used only in the click handler — when creating
// the temporary <a download> link, so server rendering is safe.`,
      },
      styling: {
        title: 'Styling with customClass',
        text: '<code>customClass</code> applies classes to the <code>&lt;ngx-screenshot-button&gt;</code> host, so the consumer\'s regular scoped styles override <code>--ngx-screenshot-*</code> and define custom host styles such as <code>box-shadow</code>. Classes from <code>class="..."</code> are preserved.',
        code: `<!-- player.component.html -->
<ngx-screenshot-button
  customClass="shot shot--emerald"
  [video]="videoElement()"
/>

/* player.component.scss — scoped styles without ::ng-deep */
.shot {
  --ngx-screenshot-size: 48px;
  --ngx-screenshot-focus-color: #fbbf24;
  /* The host repeats the button radius — otherwise box-shadow draws a square. */
  border-radius: var(--ngx-screenshot-border-radius);
}

.shot--emerald {
  --ngx-screenshot-bg: #065f46;
  --ngx-screenshot-hover-bg: #047857;
  --ngx-screenshot-color: #ecfdf5;
  --ngx-screenshot-border-radius: 12px;
  box-shadow: 0 6px 16px rgba(4, 120, 87, 0.4);
}

// customClass applies classes to the <ngx-screenshot-button> host,
// CSS variables are inherited by the inner button.
// customClass does not remove classes from class="...".`,
      },
    },
  },
};
