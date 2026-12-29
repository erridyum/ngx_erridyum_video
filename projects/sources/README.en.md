# @erridyum/ngx-video-sources

Streaming video sources for the `ngx-erridyum-video` player: an HLS manifest in `<video>`
through `hls.js` or native HLS, and a DASH manifest through `dash.js`. The
directives do not manage the interface and do not replace `VideoService`: they
deliver the stream and report quality levels and errors, while the player state
stays with the service.

## When to use

- Connect an HLS or DASH stream.
- Get quality levels and errors and let users choose the quality.

## What's inside

Each item has its own README; on the site it opens in the `/docs` section.

| Item                       | Selector               | What it can do                          | Documentation                                           |
| -------------------------- | ---------------------- | --------------------------------------- | ------------------------------------------------------- |
| `HlsSourceDirective`       | `ngxHlsSource`         | HLS stream through hls.js or native HLS | [README](src/lib/directives/hls-source/README.md)       |
| `DashSourceDirective`      | `ngxDashSource`        | DASH stream through dash.js (MSE only)  | [README](src/lib/directives/dash-source/README.md)      |
| `QualitySwitcherComponent` | `ngx-quality-switcher` | Video quality selection                 | [README](src/lib/components/quality-switcher/README.md) |

## Requirements

- Angular 22+
- `@erridyum/ngx-video-core` (peer dependency)
- `hls.js` (peer dependency; needed only for `HlsSourceDirective`)
- `dashjs` (peer dependency; needed only for `DashSourceDirective`)

The compatible ranges of `hls.js` and `dashjs` are declared in the package's
`peerDependencies`.

## Installation

```sh
npm install @erridyum/ngx-video-sources hls.js dashjs
```

## Quick start

```typescript
import { Component, signal } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import type { QualityInterface, VideoError } from '@erridyum/ngx-video-core';
import { HlsSourceDirective } from '@erridyum/ngx-video-sources';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, HlsSourceDirective],
  providers: [VideoService],
  template: ` <video ngxVideo [ngxHlsSource]="src" [level]="level()" (levelsChange)="onLevelsChange($event)" (error)="onError($event)" playsinline></video> `,
})
export class PlayerComponent {
  readonly src = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
  readonly level = signal<string | null>(null);

  protected onLevelsChange(levels: readonly QualityInterface[]): void {
    // Render the quality select: value is level.id; automatic selection uses an empty value.
  }

  protected onError(error: VideoError | Event): void {
    // `(error)` on <video> also catches the native event: VideoError has code.
    if (!('code' in error) || typeof error.code !== 'string') {
      return;
    }

    // error.code is the machine contract; UI text comes from the NGX_VIDEO_I18N dictionary.
  }
}
```

With MSE available in the browser, `hls.js` drives the stream — that is how
quality levels become available. Without MSE (iOS Safari), `hls.js` is not
loaded: the URL is set on `video.src`. If MSE is available but
`Hls.isSupported() === false`, native HLS is used when the browser supports it;
otherwise the directive emits `source-not-supported`. In native mode quality
levels are unavailable.

DASH uses `DashSourceDirective` (`[ngxDashSource]`) and `dashjs`: the manifest is
loaded through MSE only, there is no native fallback. Levels, the `level` input
and errors work the same way as with HLS:

```html
<video ngxVideo [ngxDashSource]="dashSrc" [level]="level()" (levelsChange)="onLevelsChange($event)" (levelChange)="onLevelChange($event)" playsinline></video>
```

## Quality selection

`QualitySwitcherComponent` is built on a native `<select>`: it shows an
automatic-selection option with a dictionary label and the levels from `levels`, and
on selection it emits the level `id` or `null` for automatic selection. It does not
parse manifests, keeps no state and does not apply quality.

```html
<video ngxVideo [ngxHlsSource]="src" [level]="level()" (levelsChange)="onLevelsChange($event)" (levelChange)="onLevelChange($event)" playsinline></video>

<ngx-quality-switcher [levels]="levels()" [level]="level()" (levelChange)="level.set($event)" />
```

```typescript
readonly levels = signal<readonly QualityInterface[]>([]);
readonly level = signal<string | null>(null);
readonly currentLevel = signal<QualityInterface | null>(null);

protected onLevelsChange(levels: readonly QualityInterface[]): void {
  this.levels.set(levels);

  if (this.level() !== null && !levels.some((item) => item.id === this.level())) {
    this.level.set(null);
  }
}

protected onLevelChange(level: QualityInterface | null): void {
  // The directive's `levelChange` emits QualityInterface | null,
  // while the component's `levelChange` is string | null: different contracts.
  this.currentLevel.set(level);
}
```

Full documentation is in the
[component README](src/lib/components/quality-switcher/README.md).

## Localization

Quality-switcher labels, fallback level names, and `VideoError` messages come from
the shared `NGX_VIDEO_I18N` dictionary in the `core` package. English is used by
default; a ready Russian dictionary is available as `NGX_VIDEO_I18N_RU`. For setup,
custom languages, and partial overrides, see the
[localization page](../core/src/lib/i18n/README.md).

## Compatibility

Selectors, inputs, outputs and the `QualityInterface` format are the public
contract. The package does not change the public API of `core`.

## License

MIT

---

Core documentation: [@erridyum/ngx-video-core](../core/README.md).
