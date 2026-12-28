# CaptureService

Frame capture, clip recording and GIF creation from an already playing `<video>`.
The service receives a native `HTMLVideoElement`, grabs data through Canvas and
`MediaRecorder`, and returns a `Blob` or a `ClipRecording` object.

## When to use

- You need to take a frame, record a clip, or create a GIF programmatically.
- You need capture without ready-made buttons, inside your own interface.
- You need to control recording: stop or cancel it according to your own rules.

The service has no UI of its own. The "Start recording" and "Stop" buttons in the demo
are part of the demo page and call the service methods. For a ready-made component
with buttons, a timer, and a limit, use [ClipRecorder](../../components/clip-recorder/README.md).

## Purpose and responsibilities

**What it can do:**

- captures the current video frame into a `Blob` through Canvas;
- records a fragment through `MediaRecorder` and returns a `ClipRecording`;
- creates a GIF with its own dependency-free encoder;
- normalizes errors into a `CaptureError` with a code.

## Import

```typescript
import { CaptureService } from '@erridyum/ngx-video-capture';
```

## Usage

```typescript
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { CaptureService } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  providers: [VideoService],
  template: ` <video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video> `,
})
export class PlayerComponent {
  private readonly capture = inject(CaptureService);
  private readonly videoRef = viewChild.required<ElementRef<HTMLVideoElement>>('video');

  readonly src = 'https://example.com/video.mp4';

  protected async takeFrame(): Promise<void> {
    const blob = await this.capture.captureFrame(this.videoRef().nativeElement, {
      type: 'image/jpeg',
      quality: 0.9,
    });

    // The ready frame: displaying and downloading it is up to your app.
  }
}
```

## API

### captureFrame

Captures the current video frame into a `Blob`.

```typescript
const blob = await capture.captureFrame(video, {
  type: 'image/jpeg',
  quality: 0.9,
  maxWidth: 1280,
  maxHeight: 720,
});
```

| Option      | Default     | Description                                   |
| ----------- | ----------- | --------------------------------------------- |
| `type`      | `image/png` | `image/png`, `image/jpeg` or `image/webp`     |
| `quality`   | `0.92`      | Quality `0..1`; only applies to JPEG and WebP |
| `maxWidth`  | native      | Maximum width, px; the frame is not upscaled  |
| `maxHeight` | native      | Maximum height, px; the frame is not upscaled |

The frame is drawn to Canvas with its aspect ratio preserved;
`maxWidth`/`maxHeight` are a maximum, not a target. Numeric options are validated:
the defaults and range limits are listed in the table. If the video has no frame
yet (`videoWidth` or `videoHeight` is zero), the promise rejects with code
`no-video`.

### recordClip

Starts recording a fragment from the current video state.

```typescript
const recording = capture.recordClip(video, {
  mimeType: 'video/webm;codecs=vp9,opus',
  videoBitsPerSecond: 2_500_000,
  audioBitsPerSecond: 128_000,
  timeslice: 1000,
});
```

| Option               | Default     | Description                                                  |
| -------------------- | ----------- | ------------------------------------------------------------ |
| `mimeType`           | auto        | Explicit MIME; an unsupported one — error `recording-failed` |
| `videoBitsPerSecond` | `2 500 000` | Video bitrate                                                |
| `audioBitsPerSecond` | `128 000`   | Audio bitrate                                                |
| `timeslice`          | `1000`      | Data chunk interval, ms; `0` — no `timeslice`                |

If `mimeType` is not set, the first supported one of
`video/webm;codecs=vp9,opus`, `video/webm;codecs=vp8,opus`, `video/webm`,
`video/mp4` is chosen via `MediaRecorder.isTypeSupported`. The resulting MIME is
always available in `blob.type`.

Clip recording returns an object with a state signal and control methods:

```typescript
const recording = this.capture.recordClip(video);

recording.state(); // 'recording' | 'stopped' | 'cancelled' | 'error'

const blob = await recording.stop(); // actual MIME is in blob.type
recording.cancel(); // cancel: a pending stop() rejects with code 'aborted'
```

`ClipRecording`:

- `state` — signal `'recording' | 'stopped' | 'cancelled' | 'error'`;
- `stop()` — stops recording and returns a `Blob`; idempotent: a repeated call
  returns the same promise; empty data — error `recording-failed`;
- `cancel()` — stops `MediaRecorder`, discards the data and stops the
  `MediaStream` tracks; the state is `cancelled`, and a pending `stop()` rejects
  with code `aborted`.

Recording starts from the current state: if the video is paused, frames in the
clip may repeat — that is the parent's responsibility, the service does not call
`play()`. A `MediaRecorder` error moves the recording to the `error` state, and a
pending `stop()` rejects with code `recording-failed`.

### captureGif

Records a GIF from the current video state.

```typescript
const blob = await capture.captureGif(video, {
  fps: 10,
  duration: 2000,
  width: 320,
  loop: true,
});
```

| Option     | Default | Description                             |
| ---------- | ------- | --------------------------------------- |
| `fps`      | `10`    | Frame rate, from 1 to 30                |
| `duration` | `3000`  | Duration, ms, from 100 to 15 000        |
| `width`    | `320`   | GIF width, px, from 16 to 640           |
| `loop`     | `true`  | Looping via the Netscape loop extension |

The result is a real `image/gif` assembled by its own dependency-free encoder: a
GIF89a header, a global 3-3-2 256-color palette, the nearest color for each
pixel, LZW with a minimum code size of 8, a Graphic Control Extension with a
delay of `max(2, round(100 / fps))` hundredths of a second and the Netscape loop
extension when `loop: true`. The height is derived from the video proportions.

## Errors

Methods reject the promise or throw a plain `CaptureError` object — the same way
`core` returns `VideoError`:

```typescript
interface CaptureError {
  readonly code: CaptureErrorCode;
  readonly cause?: unknown;
}
```

| Code               | When it occurs                                                            |
| ------------------ | ------------------------------------------------------------------------- |
| `unsupported`      | A required API is missing or server-side rendering                        |
| `no-video`         | The video has no frame yet: metadata is not loaded                        |
| `canvas-failed`    | Canvas was not created, `toBlob` returned `null` or the canvas is tainted |
| `recording-failed` | Unsupported MIME, `captureStream()` failure or an empty recording         |
| `gif-failed`       | GIF encoding failed                                                       |
| `aborted`          | Recording was cancelled via `cancel()`                                    |

`code` is a machine contract, `cause` is the original error
(`DOMException`, `Error`). There is no ready-made text in the error: the UI gets
it by code from the `NGX_VIDEO_I18N` dictionary (`capture.errors`). Build your
logic on `code`; for dictionary setup, see the
[package README](../../../../README.md#localization).

## CORS and canvas taint

The frame and GIF are read from Canvas. If the video is loaded from another
origin without CORS headers, the canvas becomes tainted and
`toBlob`/`getImageData` throw `SecurityError` — the service returns
`canvas-failed` with the original error in `cause`. That is why `<video>` needs
`crossorigin="anonymous"` and the video server needs the
`Access-Control-Allow-Origin` header.

`MediaRecorder` works with an already obtained stream: `video.captureStream()`
may fail for protected content (DRM/EME) — that is also `recording-failed`.

## GIF limitations

- The palette is fixed: 256 colors, 3-3-2, with no adaptation to the frame and
  no dithering — smooth gradients may look rougher than the original.
- There is no transparency: all frames are opaque, the Graphic Control Extension
  has no transparent index.
- There are no local palettes: one global palette for the whole file.
- The frame delay is the same for the whole file and cannot be less than 2
  hundredths of a second.
- The file size grows with `width × fps × duration`: 320 px, 10 fps and 2–3
  seconds is a reasonable choice for a preview.

## SSR

The service can be injected on the server: there is no `window`, `document` or
`MediaRecorder` at the top level of the module. On the server the methods reject
(and `recordClip` throws) with code `unsupported`; the check goes through
`isPlatformBrowser`/`PLATFORM_ID`.

---

[Package README](../../../../README.md)
