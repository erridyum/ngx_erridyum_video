# @erridyum/ngx-video-capture

Пакет снимает кадры, записывает клипы и собирает GIF из уже играющего `<video>`.
В основе — `CaptureService`: он получает `HTMLVideoElement`, работает через
Canvas и `MediaRecorder` и возвращает `Blob` или объект записи. Поверх сервиса
есть готовая кнопка скриншота и компонент записи клипа с таймером.

## Когда использовать

- Снимать кадры, записывать клипы и собирать GIF из играющего видео.
- Использовать это программно или через готовые кнопки.

## Что в пакете

| Элемент                     | За что отвечает                     | Документация                                             |
| --------------------------- | ----------------------------------- | -------------------------------------------------------- |
| `CaptureService`            | Кадр, клип и GIF без UI             | [README](src/lib/services/capture-service/README.md)     |
| `ScreenshotButtonComponent` | Кнопка скриншота и скачивание файла | [README](src/lib/components/screenshot-button/README.md) |
| `ClipRecorderComponent`     | UI записи клипа: кнопки и таймер    | [README](src/lib/components/clip-recorder/README.md)     |

## Требования

- Angular 22+
- `@erridyum/ngx-video-core` (peer-зависимость, для совместной работы с
  `VideoService` и типами ошибок)
- Браузер с Canvas и `MediaRecorder` для записи клипа

## Установка

```sh
npm install @erridyum/ngx-video-capture
```

## Быстрый старт

```typescript
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { CaptureService } from '@erridyum/ngx-video-capture';
import type { ClipRecording } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  providers: [VideoService],
  template: `
    <video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>

    <button type="button" (click)="captureFrame()">Кадр</button>
    <button type="button" (click)="startRecording()">Начать запись</button>
    <button type="button" (click)="stopRecording()">Остановить</button>
    <button type="button" (click)="captureGif()">GIF</button>
  `,
})
export class PlayerComponent {
  private readonly capture = inject(CaptureService);
  private readonly videoRef = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  private recording: ClipRecording | null = null;

  readonly src = 'https://example.com/video.mp4';

  protected async captureFrame(): Promise<void> {
    const blob = await this.capture.captureFrame(this.videoRef().nativeElement, { type: 'image/jpeg', quality: 0.9, maxWidth: 1280 });

    this.download(blob, 'frame.jpg');
  }

  protected startRecording(): void {
    this.recording = this.capture.recordClip(this.videoRef().nativeElement, { videoBitsPerSecond: 2_500_000, timeslice: 1000 });
  }

  protected async stopRecording(): Promise<void> {
    const blob = await this.recording?.stop();

    if (blob) {
      this.download(blob, 'clip.webm');
    }
  }

  protected async captureGif(): Promise<void> {
    const blob = await this.capture.captureGif(this.videoRef().nativeElement, { fps: 10, duration: 2000, width: 320, loop: true });

    this.download(blob, 'capture.gif');
  }

  private download(blob: Blob, fileName: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = fileName;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}
```

`CaptureService` не управляет воспроизведением: `play()`, `pause()`, `seek()` и
`toggle()` остаются за `VideoService`. Скачивание файлов — тоже задача
потребителя: сервис отдаёт только `Blob`. Подробная документация сервиса — в
[README CaptureService](src/lib/services/capture-service/README.md).

## ScreenshotButton

Готовая кнопка скриншота: по клику вызывает `CaptureService.captureFrame()`,
эмитит `capture` с готовым `Blob` и по умолчанию скачивает файл. Захват остаётся
в сервисе, а `play()`, `pause()` и `seek()` — за `VideoService`.

```html
<video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>

<ngx-screenshot-button [video]="videoElement()" (capture)="onCapture($event)" (captureError)="onError($event)" />
```

Имя файла собирается с расширением по MIME-типу, ошибки приходят в
`captureError`, а `download = false` оставляет потребителю только `Blob`.
Поддерживаются CSS-переменные `--ngx-screenshot-*`, `customClass`,
`iconTemplate` и SSR.

Подробно — в
[README компонента](src/lib/components/screenshot-button/README.md).

## ClipRecorder

UI записи клипа: кнопки старта и остановки с подписями из словаря, таймер,
индикатор и автоматическая остановка по `maxDuration`. Компонент вызывает
`CaptureService.recordClip()`, владеет полученным `ClipRecording` и отдаёт
готовый `Blob` через `recordStop`; плеером он не управляет и файлы не скачивает.

```html
<video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>

<ngx-clip-recorder [video]="videoElement()" [maxDuration]="30" (recordStart)="onRecordStart()" (recordStop)="onRecordStop($event)" (recordError)="onError($event)" />
```

`maxDuration` — секунды (`0` — без ограничения); ошибки приходят в `recordError`,
а `maxDuration`, `indicatorTemplate`, CSS-переменные и `customClass` настраивают
поведение и вид. SSR безопасен: на верхнем уровне модуля нет DOM и
`MediaRecorder`.

Подробно — в [README компонента](src/lib/components/clip-recorder/README.md).

## Локализация

Подписи кнопок, ARIA-тексты и сообщения `CaptureError` берутся из общего словаря
`NGX_VIDEO_I18N` пакета `core`. По умолчанию используется английский, русский
готов в `NGX_VIDEO_I18N_RU`. Подключение, свой язык и частичные переопределения — на
[странице локализации](../core/src/lib/i18n/README.md).

## Совместимость

Имена методов, поля опций, структура `CaptureError` и значения `CaptureErrorCode`
— публичный контракт. Публичный API `core` пакет не меняет.

## Лицензия

MIT

---

Документация ядра: [@erridyum/ngx-video-core](../core/README.md).
