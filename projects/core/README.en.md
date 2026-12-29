# @erridyum/ngx-video-core

The foundation of `ngx-erridyum-video`: a service and directive for working with
`<video>` in Angular. The package brings no markup or styles — only video state
and control over it.

## When to use

- Track the state of a plain `<video>` in Angular: playback, time, volume, buffer, and errors.
- Control it from your own UI: play and pause, seek, change the volume and playback speed.

## What's inside

| Entity                                       | Purpose                                                                                                       | Documentation                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `VideoService`                               | Keeps the video state and controls it: time, volume, playback, errors. Available as signals and Observables.  | [README](src/lib/services/video-service/README.md) |
| `VideoDirective` (`[ngxVideo]`)              | Connects a `<video>` element to the service. Usually, attaching the directive to the element is all you need. | —                                                  |
| `VideoState`, `VideoError`, `VideoErrorCode` | State and error types.                                                                                        | —                                                  |
| `QualityInterface`                           | Describes a quality level for HLS/DASH streams; used by the `sources` package and the quality switcher.       | —                                                  |
| `formatTime`                                 | Turns seconds into `mm:ss` or `h:mm:ss`.                                                                      | —                                                  |
| `NGX_VIDEO_I18N`, `NgxVideoI18n`             | Shared dictionary of user-facing strings, its type, and the `provideNgxVideoI18n` provider.                   | [Localization](#localization)                      |

## Requirements

- Angular 22+
- RxJS 7.8+

## Installation

```sh
npm install @erridyum/ngx-video-core
```

## Quick start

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

The directive connects the service to `<video>` and listens to its events. When the component is destroyed, it disconnects the service and resets the state.

Detailed service documentation — signals, Observables, commands, states, errors,
and SSR — is in the [VideoService README](src/lib/services/video-service/README.md).

## API

### Directive

Attach the directive to `<video>` (selector `video[ngxVideo]`, `exportAs: 'ngxVideo'`):

```html
<video ngxVideo [src]="src"></video>
```

You can also get the service from the directive itself:

```html
<video ngxVideo #player="ngxVideo" [src]="src"></video> <button (click)="player.service.toggle()">Play</button>
```

### Types

```typescript
type VideoState = 'idle' | 'playing' | 'paused' | 'buffering' | 'seeking' | 'ended' | 'error';

type VideoErrorCode = 'aborted' | 'network' | 'decode' | 'source-not-supported' | 'playback-blocked' | 'unknown';

interface VideoError {
  readonly code: VideoErrorCode;
  readonly cause?: unknown;
}

interface QualityInterface {
  readonly id: string;
  readonly label: string;
  readonly width?: number;
  readonly height?: number;
  readonly bitrate?: number;
}
```

`QualityInterface` is a shared type for the `sources` package (HLS/DASH and
the quality switcher). `VideoService` itself does not keep quality levels.

### `formatTime` utility

```typescript
import { formatTime } from '@erridyum/ngx-video-core';

formatTime(0); // '00:00'
formatTime(7); // '00:07'
formatTime(67); // '01:07'
formatTime(3599); // '59:59'
formatTime(3600); // '1:00:00'
formatTime(3723); // '1:02:03'
formatTime(Number.NaN); // '00:00'
formatTime(-5); // '00:00'
formatTime(null); // '00:00'
```

Finite non-negative numbers are supported; other values become `'00:00'`, so the
template never displays garbage.

## Localization

Every user-facing string in the library — labels, ARIA text, and error messages —
lives in the typed `NgxVideoI18n` dictionary. Components receive it through the
`NGX_VIDEO_I18N` token, so no text is hard-coded in their logic. The library has no
list of languages and no binding to language codes: the application decides which
dictionary to pass. The layer's demo and API are on the
[localization page](src/lib/i18n/README.md).

### Dictionary and API

- `NGX_VIDEO_I18N_EN` — English dictionary, used by default.
- `NGX_VIDEO_I18N_RU` — ready Russian dictionary.
- `provideNgxVideoI18n(base, overrides?)` — provides a base dictionary and optional
  partial overrides. Both arguments can be signals.
- `NgxVideoI18nOverrides` — partial dictionary type: override only the strings you
  need.
- `mergeVideoI18n(base, overrides)` — merges a partial dictionary over a base one and
  returns a full dictionary.
- `NGX_VIDEO_I18N` — token for reading the dictionary and switching languages at
  runtime.
- `formatVideoI18n(template, values)` — fills placeholders such as `{title}` and
  `{time}`.

Keys are grouped by package:

- `errors` — `VideoError` messages keyed by `VideoErrorCode`;
- `controls` — `bufferingIndicator.loading`, `fullscreenButton.enter`/`exit`,
  `playButton.play`/`pause`, `timeDisplay.of`, `volumeSlider.label`;
- `timeline` — `timeline.label`/`valueText`,
  `chapterMarkers.groupLabel`/`markerLabel`;
- `extras` — `clickToPlayOverlay.label`, `errorDisplay.retry`,
  `speedControl.label`;
- `sources` — `levelFallback`, `qualitySwitcher.auto`/`label`;
- `capture` — `errors` keyed by `CaptureErrorCode`,
  `clipRecorder.groupLabel`/`start`/`stop`/`startAria`/`stopAria`,
  `screenshotButton.capture`/`capturing`.

`timeline.timeline.valueText`, `timeline.chapterMarkers.markerLabel`, and
`sources.levelFallback` are templates with placeholders; `formatVideoI18n` fills
them. Component inputs such as `ariaLabel` override the label of a specific instance
on top of the dictionary.

### Error text

`VideoError` and `CaptureError` contain only `code` and `cause`: there is no
ready-made text in the error. The UI gets the message from the dictionary by code:

```ts
readonly i18n = inject(NGX_VIDEO_I18N);

@if (video.error(); as error) {
  <p role="alert">{{ i18n().errors[error.code] }}</p>
}
```

`ErrorDisplayComponent` from the `extras` package does this itself. In your own screen,
use the `errors` entry for `VideoError` and the `capture.errors` entry for
`CaptureError`.

### Ready-made language

The English dictionary works without configuration. Russian is enabled in one line:

```ts
import { NGX_VIDEO_I18N_RU, provideNgxVideoI18n } from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [provideNgxVideoI18n(NGX_VIDEO_I18N_RU)],
});
```

### Your own language

A complete dictionary of any language is an `NgxVideoI18n` object; it can be passed
as the first argument of `provideNgxVideoI18n`. For an incremental translation, it is
easier to start from a ready base and override only the translated keys:

```ts
import { NGX_VIDEO_I18N_EN, provideNgxVideoI18n } from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [
    provideNgxVideoI18n(NGX_VIDEO_I18N_EN, {
      errors: {
        network: 'Das Video konnte nicht geladen werden.',
      },
      controls: {
        playButton: {
          play: 'Abspielen',
          pause: 'Pause',
        },
      },
    }),
  ],
});
```

Untranslated keys remain English. If you need a standalone complete dictionary for
reuse, build it with `mergeVideoI18n(NGX_VIDEO_I18N_EN, overrides)`.

### Partial overrides

The second argument of `provideNgxVideoI18n` is a deep partial: you can change one
string without listing the other keys and even the other messages in the same group.

```ts
import { NGX_VIDEO_I18N_EN, provideNgxVideoI18n } from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [
    provideNgxVideoI18n(NGX_VIDEO_I18N_EN, {
      errors: {
        network: 'The video server is unavailable.',
      },
    }),
  ],
});
```

This works for every dictionary key: error messages, labels, ARIA text, and templates.
If an override depends on the locale, pass signals for both the base dictionary and
the overrides — components update when they change.

### Runtime language switching

The application chooses the language: the library only receives a dictionary. If the
locale lives in a signal, build a `computed` from the locale table and pass it to
`provideNgxVideoI18n`. When the signal changes, components update without a reload.

```ts
import { computed, signal } from '@angular/core';
import { NGX_VIDEO_I18N_EN, NGX_VIDEO_I18N_RU, provideNgxVideoI18n, type NgxVideoI18n } from '@erridyum/ngx-video-core';

// Application locales mapped to library dictionaries.
const LIBRARY_I18N: Record<'en' | 'ru', NgxVideoI18n> = {
  en: NGX_VIDEO_I18N_EN,
  ru: NGX_VIDEO_I18N_RU,
};

// locale is the application's current-locale signal.
const locale = signal<'en' | 'ru'>('en');
const i18n = computed(() => LIBRARY_I18N[locale()]);

bootstrapApplication(AppComponent, {
  providers: [provideNgxVideoI18n(i18n)],
});
```

If the locale comes from a DI service, the same `computed` can be returned from a
factory for the `NGX_VIDEO_I18N` provider — that is how the demo site selects its
dictionary. Adding a language to an application is a dictionary plus an entry in the
locale table; the library does not limit their number.

## Compatibility

Signal names, Observables, methods, and type fields are a public contract.

## License

MIT
