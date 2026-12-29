# @erridyum/ngx-video-extras

Additional features for the `ngx-erridyum-video` player: first-play overlay, error
handling, playback speed, keyboard, gestures, and subtitles. Each item is
standalone: it does not control media and knows nothing about `VideoService`;
state comes in through inputs, actions go out through outputs.

## When to use

- Add a first-play overlay and error display.
- Give users playback speed, keyboard control, gestures, or WebVTT subtitles.

## What's inside

Each item has its own README; on the site it opens in the `/docs` section.

| Item                          | Selector                    | What it can do                            | Documentation                                                |
| ----------------------------- | --------------------------- | ----------------------------------------- | ------------------------------------------------------------ |
| `ClickToPlayOverlayComponent` | `ngx-click-to-play-overlay` | Play button overlay to start on a gesture | [README](src/lib/components/click-to-play-overlay/README.md) |
| `ErrorDisplayComponent`       | `ngx-error-display`         | Error message and a retry button          | [README](src/lib/components/error-display/README.md)         |
| `SpeedControlComponent`       | `ngx-speed-control`         | Playback speed selection                  | [README](src/lib/components/speed-control/README.md)         |
| `KeyboardShortcutsDirective`  | `ngxKeyboardShortcuts`      | Keyboard control of the player            | [README](src/lib/directives/keyboard-shortcuts/README.md)    |
| `GestureDirective`            | `ngxGesture`                | Swipes: seek, volume, brightness          | [README](src/lib/directives/gesture/README.md)               |
| `SubtitleRendererComponent`   | `ngx-subtitle-renderer`     | WebVTT subtitle rendering                 | [README](src/lib/components/subtitle-renderer/README.md)     |

## Requirements

- Angular 22+
- `@erridyum/ngx-video-core` (peer dependency)

## Installation

```sh
npm install @erridyum/ngx-video-extras
```

## Quick start

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { ClickToPlayOverlayComponent } from '@erridyum/ngx-video-extras';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, ClickToPlayOverlayComponent],
  template: `
    <div class="player">
      <video ngxVideo [src]="src" playsinline (click)="video.pause()"></video>

      <ngx-click-to-play-overlay [state]="video.state()" (play)="video.play()" />
    </div>
  `,
  styles: `
    .player {
      position: relative;
      background: #000;
    }
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

The overlay exists in the DOM only in the `idle` and `paused` states. A click on
it emits `play`, and the parent starts playback.

## Styling

The components expose CSS variables with defaults in `:host` and a
`customClass` input that is applied to the host element. The look is overridden
with regular scoped component styles — no `::ng-deep`. The `GestureDirective` and
`KeyboardShortcutsDirective` directives render no markup and have no `customClass`
or CSS variables.

```scss
ngx-click-to-play-overlay {
  --ngx-overlay-size: 96px;
  --ngx-overlay-bg: #059669;
  --ngx-overlay-hover-bg: #047857;
}
```

```html
<ngx-click-to-play-overlay customClass="my-overlay" [state]="video.state()" (play)="video.play()" />
```

See the README of each component with CSS variables for its full table.

## Localization

Component labels, ARIA text, and error messages come from the shared
`NGX_VIDEO_I18N` dictionary in the `core` package. English is used by default; a
ready Russian dictionary is available as `NGX_VIDEO_I18N_RU`. For setup, custom
languages, and partial overrides, see the
[localization page](../core/src/lib/i18n/README.md).

## Compatibility

Selectors, inputs, outputs, and CSS variables are the public contract.

## License

MIT

---

Core documentation: [@erridyum/ngx-video-core](../core/README.md).
