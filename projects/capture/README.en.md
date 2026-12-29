# @erridyum/ngx-video-capture

The package takes frames, records clips, and builds GIFs from an already playing
`<video>`. `CaptureService` does the main work: it reads an `HTMLVideoElement`
through Canvas and `MediaRecorder` and returns a `Blob` or a recording object. A
ready-made screenshot button and a clip recorder with a timer are built on top of
the service.

## When to use

- Take still frames, record clips, and create GIFs from a playing video.
- Use these features programmatically or through ready-made buttons.

## What's inside

| Item                        | What it can do                       | Documentation                                            |
| --------------------------- | ------------------------------------ | -------------------------------------------------------- |
| `CaptureService`            | Frame, clip and GIF without UI       | [README](src/lib/services/capture-service/README.md)     |
| `ScreenshotButtonComponent` | Screenshot button and file download  | [README](src/lib/components/screenshot-button/README.md) |
| `ClipRecorderComponent`     | Clip recording UI: buttons and timer | [README](src/lib/components/clip-recorder/README.md)     |

## Requirements

- Angular 22+
- `@erridyum/ngx-video-core` (peer dependency, for working together with
  `VideoService` and error types)
- A browser with Canvas and `MediaRecorder` for clip recording

## Installation

```sh
npm install @erridyum/ngx-video-capture
```

## Quick start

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

    <button type="button" (click)="captureFrame()">Frame</button>
    <button type="button" (click)="startRecording()">Start recording</button>
    <button type="button" (click)="stopRecording()">Stop</button>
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

`CaptureService` does not control playback: `play()`, `pause()`, `seek()` and
`toggle()` stay with `VideoService`. Downloading files is also the consumer's
job: the service only returns a `Blob`. Detailed service documentation is in the
[CaptureService README](src/lib/services/capture-service/README.md).

## ScreenshotButton

A ready-made screenshot button: on click it calls
`CaptureService.captureFrame()`, emits `capture` with a ready `Blob` and
downloads the file by default. Capture stays in the service, while `play()`,
`pause()` and `seek()` stay with `VideoService`.

```html
<video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>

<ngx-screenshot-button [video]="videoElement()" (capture)="onCapture($event)" (captureError)="onError($event)" />
```

The file name is assembled with an extension based on the MIME type, errors
arrive in `captureError`, and `download = false` leaves only the `Blob` to the
consumer. CSS variables `--ngx-screenshot-*`, `customClass`, `iconTemplate` and
SSR are supported.

See the [component README](src/lib/components/screenshot-button/README.md)
for details.

## ClipRecorder

Clip recording UI: start and stop buttons with dictionary labels, a timer, an
indicator and automatic stop at `maxDuration`. The component calls
`CaptureService.recordClip()`, owns the resulting `ClipRecording` and returns a
ready `Blob` through `recordStop`; it does not control the player and does not
download files.

```html
<video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video>

<ngx-clip-recorder [video]="videoElement()" [maxDuration]="30" (recordStart)="onRecordStart()" (recordStop)="onRecordStop($event)" (recordError)="onError($event)" />
```

`maxDuration` is in seconds (`0` means no limit); errors arrive in
`recordError`, while `maxDuration`, `indicatorTemplate`, CSS variables and
`customClass` configure behavior and appearance. SSR is safe: there is no DOM
and no `MediaRecorder` at the top level of the module.

See the [component README](src/lib/components/clip-recorder/README.md) for
details.

## Localization

Button labels, ARIA text, and `CaptureError` messages come from the shared
`NGX_VIDEO_I18N` dictionary in the `core` package. English is used by default; a
ready Russian dictionary is available as `NGX_VIDEO_I18N_RU`. For setup, custom
languages, and partial overrides, see the
[localization page](../core/src/lib/i18n/README.md).

## Compatibility

Method names, option fields, the `CaptureError` structure and
`CaptureErrorCode` values are a public contract. The package does not change the
public API of `core`.

## License

MIT

---

Core documentation: [@erridyum/ngx-video-core](../core/README.md).
