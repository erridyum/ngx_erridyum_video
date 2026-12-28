# @erridyum/ngx-video-timeline

A timeline for the `ngx-erridyum-video` player: a seek bar, a frame preview, and chapter
markers. Each component is self-contained: it does not control the media and knows
nothing about `VideoService`; state comes in through inputs, actions go out
through outputs.

## When to use

- Add a seek bar with progress and buffering.
- Show a frame preview and chapter markers.

## What's inside

Each component has its own README; on the site it opens in the `/docs` section.

| Component                  | Selector               | What it can do                                       | Documentation                                           |
| -------------------------- | ---------------------- | ---------------------------------------------------- | ------------------------------------------------------- |
| `TimelineComponent`        | `ngx-timeline`         | Progress, buffer, click/drag/keyboard                | [README](src/lib/components/timeline/README.md)         |
| `TimelinePreviewComponent` | `ngx-timeline-preview` | Frame under the cursor via a hidden video and canvas | [README](src/lib/components/timeline-preview/README.md) |
| `ChapterMarkersComponent`  | `ngx-chapter-markers`  | Chapter markers, active chapter                      | [README](src/lib/components/chapter-markers/README.md)  |

## Requirements

- Angular 22+
- `@erridyum/ngx-video-core` (peer dependency)

## Installation

```sh
npm install @erridyum/ngx-video-timeline
```

## Quick start

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { TimelineComponent } from '@erridyum/ngx-video-timeline';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, TimelineComponent],
  template: `
    <video ngxVideo [src]="src" (click)="video.toggle()"></video>

    <ngx-timeline [currentTime]="video.time()" [duration]="video.duration()" [buffered]="video.buffered()" (seek)="video.seek($event)" />
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

The timeline only renders state and reports gestures. The parent applies the
seek.

## Full example: timeline, preview, and chapters

```html
<div class="player">
  <video ngxVideo [src]="src" playsinline (click)="video.toggle()"></video>

  <div class="player__timeline">
    <div class="player__timeline-track">
      <ngx-timeline [currentTime]="video.time()" [duration]="video.duration()" [buffered]="video.buffered()" [previewTemplate]="preview" (seek)="video.seek($event)" />

      <ngx-chapter-markers [chapters]="chapters" [duration]="video.duration()" [currentTime]="video.time()" (chapterSelect)="video.seek($event.time)" />
    </div>
  </div>
</div>

<ng-template #preview let-time="time">
  <ngx-timeline-preview [time]="time" [src]="src" />
</ng-template>
```

```scss
.player {
  position: relative;
  background: #000;
}

.player__timeline {
  padding: 0 0.75rem 0.5rem;
}

.player__timeline-track {
  position: relative;
}
```

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { ChapterMarkersComponent, TimelineComponent, TimelinePreviewComponent, type ChapterInterface } from '@erridyum/ngx-video-timeline';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, TimelineComponent, TimelinePreviewComponent, ChapterMarkersComponent],
  templateUrl: './player.component.html',
  styleUrl: './player.component.scss',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';

  readonly chapters: readonly ChapterInterface[] = [
    { id: 'intro', time: 0, title: 'Introduction' },
    { id: 'main', time: 120, title: 'Main part' },
    { id: 'finale', time: 300, title: 'Finale' },
  ];
}
```

## Timeline behavior

While the thumb is being dragged, only the local `dragTime` moves; `seek` is
emitted once, on release. `scrubStart` and `scrubEnd` mark the start and end of
the gesture, so the parent can pause the video and resume playback afterwards.

## Frame preview

`TimelinePreviewComponent` creates a separate hidden `<video>`, seeks only that
element, and draws the frame into a canvas. The main player is not affected.

- `enabled = false` turns the preview off: no hidden video is created;
- `previewSrc` sets a separate lightweight source for the preview;
- the canvas is used only for display, so CORS is needed only for reading pixels
  and caching data URLs;
- if the frame cannot be captured, the placeholder with the time remains.

The preview works with progressive video (MP4/WebM); HLS/DASH need the `sources`
package.

## Chapters

Markers are a separate absolute layer above the timeline. The parent container
must be `position: relative` and match the timeline in height.

`chapterSelect` emits the full `ChapterInterface`, so the parent immediately gets
`time`, `title`, and `id`:

```html
<ngx-chapter-markers [chapters]="chapters" [duration]="video.duration()" [currentTime]="video.time()" (chapterSelect)="video.seek($event.time)" />
```

## Styling

All components have CSS variables with defaults in `:host` and a `customClass`
input that is applied to the host element. Detailed tables are in each
component's README.

```scss
ngx-timeline {
  --ngx-timeline-height: 6px;
  --ngx-timeline-progress-color: #34d399;
  --ngx-timeline-thumb-color: #34d399;
}

ngx-chapter-markers {
  --ngx-timeline-chapter-color: #34d399;
  --ngx-timeline-chapter-active-color: #6ee7b7;
}

ngx-timeline-preview {
  --ngx-timeline-preview-width: 200px;
}
```

## Localization

Timeline labels, chapter labels, and their ARIA text come from the shared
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
