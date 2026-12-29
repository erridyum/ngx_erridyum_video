# @erridyum/ngx-video-controls

Ready-made controls for the `ngx-erridyum-video` player. Each component is self-contained:
state comes in through inputs, actions go out through outputs, and appearance is
customized with CSS variables and `customClass`; some components also support
`ng-template`.

The package **does not control** the media element and **knows nothing** about
`VideoService`: the parent component does the wiring. That is why the same control
works both with `core` and with any custom state.

## When to use

- Add ready-made play/pause, volume, time, buffering, and fullscreen controls to the player.
- Style them to match your project.

## What's inside

Each component has its own README; on the site it opens in the `/docs` section.

| Component                     | Selector                  | What it can do                                                | Documentation                                              |
| ----------------------------- | ------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------- |
| `PlayButtonComponent`         | `ngx-play-button`         | Play/Pause button, state icon                                 | [README](src/lib/components/play-button/README.md)         |
| `VolumeSliderComponent`       | `ngx-volume-slider`       | Volume slider `0…1`                                           | [README](src/lib/components/volume-slider/README.md)       |
| `TimeDisplayComponent`        | `ngx-time-display`        | Current time and duration via `formatTime`                    | [README](src/lib/components/time-display/README.md)        |
| `FullscreenButtonComponent`   | `ngx-fullscreen-button`   | Fullscreen enter/exit button                                  | [README](src/lib/components/fullscreen-button/README.md)   |
| `BufferingIndicatorComponent` | `ngx-buffering-indicator` | Spinner for the `buffering` state, delay, and custom template | [README](src/lib/components/buffering-indicator/README.md) |

## Requirements

- Angular 22+
- `@erridyum/ngx-video-core` (peer dependency)

## Installation

```sh
npm install @erridyum/ngx-video-controls
```

## Quick start

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { PlayButtonComponent } from '@erridyum/ngx-video-controls';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, PlayButtonComponent],
  template: `
    <video ngxVideo [src]="src"></video>
    <ngx-play-button [state]="video.state()" (toggle)="video.toggle()" />
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

The button only displays state and reports a click. What exactly to do is up to the
parent: in the example above it calls `video.toggle()`.

## Building a player from controls

You can assemble a complete player from the ready-made controls. Each player
needs its own `VideoService`: add `providers: [VideoService]` to the player
component.

Example of such a player: markup, a component, and the main styles.

```html
<div #player class="player" [class.player--show-controls]="!video.isPlaying()">
  <video class="player__video" ngxVideo [src]="src" preload="metadata" playsinline (click)="video.toggle()"></video>

  @if (showCenterPlay()) {
  <ngx-play-button customClass="player__center-play" [state]="video.state()" (toggle)="video.toggle()" />
  }

  <div class="player__buffering">
    <ngx-buffering-indicator [state]="video.state()" [delay]="200" />
  </div>

  <div class="player__bar">
    <ngx-play-button customClass="player__control" [state]="video.state()" (toggle)="video.toggle()" />

    <button type="button" class="player__mute" [attr.aria-label]="muteLabel()" [attr.aria-pressed]="video.muted()" (click)="video.toggleMute()">
      <!-- mute / volume icon -->
    </button>

    <ngx-volume-slider customClass="player__volume" [volume]="video.volume()" (volumeChange)="video.setVolume($event)" />

    <ngx-time-display customClass="player__time" [currentTime]="video.time()" [duration]="video.duration()" />

    <span class="player__spacer"></span>

    <ngx-fullscreen-button customClass="player__control" [fullscreen]="isFullscreen()" (toggle)="toggleFullscreen()" />
  </div>
</div>
```

```typescript
import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent } from 'rxjs';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { BufferingIndicatorComponent, FullscreenButtonComponent, PlayButtonComponent, TimeDisplayComponent, VolumeSliderComponent } from '@erridyum/ngx-video-controls';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, PlayButtonComponent, VolumeSliderComponent, TimeDisplayComponent, FullscreenButtonComponent, BufferingIndicatorComponent],
  providers: [VideoService],
  templateUrl: './player.component.html',
  styleUrl: './player.component.scss',
})
export class PlayerComponent {
  readonly video = inject(VideoService);

  private readonly player = viewChild.required<ElementRef<HTMLElement>>('player');

  readonly isFullscreen = signal(false);

  readonly showCenterPlay = computed(() => {
    const state = this.video.state();
    return state === 'idle' || state === 'paused' || state === 'ended' || state === 'error';
  });

  readonly muteLabel = computed(() => (this.video.muted() ? 'Unmute' : 'Mute'));

  constructor() {
    fromEvent(document, 'fullscreenchange')
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.syncFullscreen());
  }

  async toggleFullscreen(): Promise<void> {
    const element = this.player().nativeElement;

    try {
      if (document.fullscreenElement === element) {
        await document.exitFullscreen();
      } else {
        await element.requestFullscreen();
      }
    } catch {
      // The browser may refuse — the state stays unchanged.
    }
  }

  private syncFullscreen(): void {
    this.isFullscreen.set(document.fullscreenElement === this.player().nativeElement);
  }
}
```

```scss
.player {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 0.75rem;
  background: #000;
}

.player__video {
  width: 100%;
  height: 100%;
  object-fit: contain;
  cursor: pointer;
}

.player__center-play {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);
}

.player__buffering {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  pointer-events: none;
}

.player__bar {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1.5rem 0.75rem 0.75rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.85));
  opacity: 0;
  transition: opacity 0.2s ease;
}

.player__spacer {
  flex: 1;
}

.player:hover .player__bar,
.player:focus-within .player__bar,
.player--show-controls .player__bar {
  opacity: 1;
}

.player:fullscreen {
  width: 100vw;
  height: 100vh;
  border-radius: 0;
  aspect-ratio: auto;
}
```

### Fullscreen the whole player, not just the video

`VideoService.toggleFullscreen()` puts `<video>` itself into fullscreen. The
control bar stays outside it and is not visible in fullscreen mode. If the
controls need to stay on screen, request fullscreen on the whole `.player` block
rather than just the video:

- keep the fullscreen state in a local signal of the player;
- update it in the `fullscreenchange` handler: check whether
  `document.fullscreenElement` equals your `.player` block;
- pass this signal to the button instead of `video.fullscreen()`.

You do not need to change `core` for this: everything is handled in the player
component.

## Multiple players on a page

By default, `VideoService` is a single instance for the whole app
(`providedIn: 'root'`). That is enough for one player. If there are several
players, add `providers: [VideoService]` to each component: the directive in its
template gets its own instance, so the players do not share state.

## Utilities

Besides the components, the package exports one utility, `clamp`. It is used by
`VolumeSliderComponent` and is available in your code.

### `clamp`

```typescript
clamp(value: number, min: number, max: number): number;
```

`clamp` keeps a number within `min…max`. For `NaN`, `Infinity`, or `-Infinity`,
it returns `min`, so `NaN` never reaches styles, attributes, or calculations.

## Styling

Components have two customization points, and they complement each other:

- **CSS variables on the element** — a shared theme for all instances:
  `ngx-play-button { --ngx-play-size: 64px; }`.
- **`customClass`** — targeted styling of a specific instance and its host
  element: layout, border, padding, specificity boost.

If the same variable is set in both places, the more specific selector wins:
`.my-button` overrides `ngx-play-button`, while the other variables from the
element keep applying. This is normal CSS cascade, there is no conflict.
`border`/`padding` from `customClass` apply to the host, not to the component's
internal markup.

Detailed tables of variables and examples are in each component's README.

## Localization

Control labels and ARIA text come from the shared `NGX_VIDEO_I18N` dictionary in
the `core` package. English is used by default; a ready Russian dictionary is
available as `NGX_VIDEO_I18N_RU`. For setup, custom languages, and partial
overrides, see the [localization page](../core/src/lib/i18n/README.md).

## Compatibility

Input and Output names, selectors, and CSS variables are part of the package's
public API.

## License

MIT

---

The service and directive for working with `<video>` live in
[@erridyum/ngx-video-core](../core/README.md).
