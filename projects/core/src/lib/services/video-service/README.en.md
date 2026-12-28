# VideoService

The video state service for `ngx-erridyum-video`: it wraps `<video>`, listens to
its events, and exposes state as signals and Observables. Use it to play and pause
the video, seek, change volume and playback speed, manage fullscreen mode, and
receive normalized errors.

## When to use

- You need a single source of truth for `<video>` state: time, playback, volume, buffer, and errors.
- You are building your own player interface and want to connect it to the video through signals or RxJS.
- You need to control playback, seeking, volume, playback speed, and fullscreen mode.

## Purpose and responsibilities

**What it can do:**

- connects to `<video>`, listens to its events, and keeps the state;
- exposes signals and Observable versions of every value;
- runs commands for playback, seeking, volume, playback speed, and fullscreen mode;
- normalizes browser errors into a `VideoError` with a code.

## Import

```typescript
import { VideoService } from '@erridyum/ngx-video-core';
```

## Usage

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';

@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  template: `
    <video ngxVideo [src]="src" playsinline (click)="video.toggle()"></video>

    <button type="button" (click)="video.toggle()">
      {{ video.isPlaying() ? 'Pause' : 'Play' }}
    </button>

    <span>{{ video.time() }} / {{ video.duration() }}</span>
    <span>state: {{ video.state() }}</span>
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

The `ngxVideo` directive connects the service to `<video>` for you. If you do not
use the directive, connect the service manually — see “Connecting to the video”.

## API

The `VideoState`, `VideoError`, and `VideoErrorCode` types are described in the
[package README](../../../../README.md#types).

### Connecting to the video

| Method                                     | Description                                                                                                                                                                                                                                                           |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `connect(element: HTMLVideoElement): void` | Connects the service to a specific `<video>`: from then on it reads the element's state and controls it. You normally don't need to call it — the `ngxVideo` directive does that for you. Use it only when you work with the service directly, without the directive. |
| `disconnect(): void`                       | Disconnects the service from the video: it stops listening to events and resets the state. The element itself stays in your markup.                                                                                                                                   |

Here is a manual connection example in case you are not using the directive:

```typescript
export class PlayerComponent implements AfterViewInit, OnDestroy {
  readonly video = inject(VideoService);
  private readonly videoEl = viewChild.required<ElementRef<HTMLVideoElement>>('videoEl');

  ngAfterViewInit(): void {
    this.video.connect(this.videoEl().nativeElement);
  }

  ngOnDestroy(): void {
    this.video.disconnect();
  }
}
```

### State signals

| Signal         | Type                         | What it means                                                                                                       |
| -------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `time`         | `Signal<number>`             | Where playback currently is, in seconds.                                                                            |
| `duration`     | `Signal<number>`             | How long the video is, in seconds. `0` until the video has loaded.                                                  |
| `state`        | `Signal<VideoState>`         | What the video is doing: `idle` (not loaded yet), `playing`, `paused`, `buffering`, `seeking`, `ended`, or `error`. |
| `volume`       | `Signal<number>`             | Volume from `0` to `1`.                                                                                             |
| `muted`        | `Signal<boolean>`            | Whether the sound is muted.                                                                                         |
| `playbackRate` | `Signal<number>`             | Playback speed: `1` is normal, `2` is twice as fast.                                                                |
| `buffered`     | `Signal<number>`             | How far (in seconds) the video is already loaded around the current position.                                       |
| `fullscreen`   | `Signal<boolean>`            | Whether the video is open in fullscreen.                                                                            |
| `error`        | `Signal<VideoError \| null>` | What went wrong while loading or playing; `null` if everything is fine.                                             |

Derived values:

| Signal      | Type              | What it means                                                                                           |
| ----------- | ----------------- | ------------------------------------------------------------------------------------------------------- |
| `progress`  | `Signal<number>`  | How much of the video has already passed: from `0` to `1`.                                              |
| `isPlaying` | `Signal<boolean>` | Whether playback is running right now. Buffering does not count — the value is `false` while buffering. |
| `hasError`  | `Signal<boolean>` | Whether there is an error right now.                                                                    |

### The same values in RxJS

If you use RxJS, every state is also available as a stream: `time$`, `duration$`,
`state$`, `volume$`, `muted$`, `playbackRate$`, `buffered$`, `fullscreen$`,
`error$`.

```typescript
import { toSignal } from '@angular/core/rxjs-interop';

readonly time = toSignal(inject(VideoService).time$, { initialValue: 0 });
```

Signals are usually more convenient in templates; Observables are better in
operator chains (`debounceTime`, `switchMap`, `combineLatest`). Both
representations always show the same thing.

### Commands

| Method                          | Returns         | What it can do                                                                                          |
| ------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------- |
| `play()`                        | `Promise<void>` | Starts playback. If the browser blocks autoplay, no exception is thrown — the error appears in `error`. |
| `pause()`                       | `void`          | Pauses the video.                                                                                       |
| `toggle()`                      | `void`          | Toggles: pauses if the video is playing, otherwise starts it.                                           |
| `seek(time: number)`            | `void`          | Seeks to a position in seconds. The position is limited to the video bounds.                            |
| `seekBy(delta: number)`         | `void`          | Seeks by `delta` seconds from the current position; `delta` can be negative.                            |
| `setVolume(volume: number)`     | `void`          | Volume from `0` to `1`; the value is limited to the range.                                              |
| `setMuted(muted: boolean)`      | `void`          | Turns sound on or off.                                                                                  |
| `toggleMute()`                  | `void`          | Toggles sound.                                                                                          |
| `setPlaybackRate(rate: number)` | `void`          | Playback speed: `1` is normal, `2` is twice as fast. Positive values are applied.                       |
| `requestFullscreen()`           | `Promise<void>` | Asks the browser to open `<video>` in fullscreen.                                                       |
| `exitFullscreen()`              | `Promise<void>` | Leaves fullscreen mode.                                                                                 |
| `toggleFullscreen()`            | `Promise<void>` | Toggles fullscreen mode.                                                                                |

What to know:

- If a pause or seek interrupts playback while it is starting, `play()` completes
  without throwing — that is not an error. If the browser blocks autoplay, `play()`
  does not throw either, but an error with the code `playback-blocked` appears in
  `error`.
- If the video is not ready to seek yet, `seek()` does not throw or report an error
  — the seek simply does not happen. The time in the UI keeps updating from the
  video's events.
- `requestFullscreen()` and `exitFullscreen()` do not throw: if the browser refuses
  (for example, in an iframe without `allowfullscreen`), no error appears in
  `error` — fullscreen mode simply does not change.

## How it works

**The state lives in signals.** Inside the service there are signals (`time`, `state`,
`volume`, …), exposed to you as read-only values. For RxJS there are Observable
versions (`time$`, `state$`, …) built from the same signals, so both always show
the same thing.

**The service does not touch your markup.** It creates no elements, changes no
styles, and knows nothing about CSS — it only reads and writes properties of your
`<video>` and listens to its events.

**Errors are normalized.** Browser `MediaError`s become a `VideoError` with a code,
so your UI can show dictionary text regardless of the browser.

### Multiple players on a page

By default `VideoService` is a single instance for the whole app (`providedIn: 'root'`),
which is enough for one player. If there are several players, add
`providers: [VideoService]` to each player component — the directive inside its
template will get its own instance:

```typescript
@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  providers: [VideoService],
  templateUrl: './player.html',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
}
```

Without a local provider, several `<video ngxVideo>` elements will share one
service, and their state will get mixed up.

## How the state changes

`state` is the current state of the video. The service updates it from events sent by
the browser instead of polling the element. Here are the main cases:

| What happens to the video                                           | What changes                                                                                                  |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| The video starts playing (`play`, `playing`)                        | `playing` — the video is playing.                                                                             |
| The video is paused (`pause`)                                       | `paused` — paused. If the video has already ended, `ended` stays.                                             |
| The video reaches the end (`ended`)                                 | `ended` — playback is finished.                                                                               |
| The browser waits for data (`waiting`)                              | `buffering` — the video cannot load fast enough.                                                              |
| The browser has loaded enough data to continue playback (`canplay`) | If the video was buffering, `state` becomes `playing` or `paused` — depending on whether the video is paused. |
| A seek starts (`seeking`)                                           | `seeking` — the video is seeking.                                                                             |
| A seek finishes (`seeked`)                                          | `ended`, `paused`, or `playing` — depending on what the video does.                                           |
| The browser learns the video duration (`loadedmetadata`)            | `state` becomes `paused` or `playing`; `time` and `duration` are updated as well.                             |
| The video starts loading (`loadstart`)                              | The error is cleared, and `state` becomes `idle`.                                                             |
| The video's link was removed or it was loaded again (`emptied`)     | `time`, `duration`, and `buffered` are reset to zero; `state` becomes `idle`.                                 |
| An error occurs (`error`)                                           | `state` becomes `error`, and a `VideoError` object with details appears in `error`.                           |

What the states mean:

- `idle` — the video has not loaded yet: the service is connected, but there is no data;
- `playing` — the video is playing;
- `paused` — the video is paused;
- `buffering` — the video is waiting for data;
- `seeking` — the video is seeking;
- `ended` — the video has ended;
- `error` — something went wrong; details are in `error`.

Other values (`time`, `duration`, `buffered`, `volume`, `playbackRate`,
`fullscreen`) are also updated from the video's events.

## Errors

| Code                   | When it appears                                           |
| ---------------------- | --------------------------------------------------------- |
| `aborted`              | Video loading was interrupted.                            |
| `network`              | A network problem: the video could not be loaded.         |
| `decode`               | The browser could not decode the stream.                  |
| `source-not-supported` | The video format or source is not supported.              |
| `playback-blocked`     | The browser did not allow autoplay without a user action. |
| `unknown`              | Everything else.                                          |

A `VideoError` contains only `code` — a short machine code — and `cause` — the
original browser error, if you need it for debugging. There is no ready-made text
in the error: the UI gets it by code from the `NGX_VIDEO_I18N` dictionary:

```ts
readonly i18n = inject(NGX_VIDEO_I18N);
```

```html
@if (video.error(); as error) {
<p role="alert">{{ i18n().errors[error.code] }}</p>
}
```

The default dictionary is English; the ready Russian dictionary is
`NGX_VIDEO_I18N_RU`. For setup, custom languages, and partial overrides, see the
[localization page](../../i18n/README.md).

## SSR

The service can be used during server-side rendering: on the server it does not
touch the DOM and does not start listening to events, so the page does not crash
because `<video>` is missing, and the state stays `idle`.

---

[Package README](../../../../README.md)
