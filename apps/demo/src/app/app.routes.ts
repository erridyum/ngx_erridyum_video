import { inject } from '@angular/core';
import { Routes } from '@angular/router';

import { docsIndexResolver } from './docs/resolvers/docs-index.resolver';
import { docsPageResolver } from './docs/resolvers/docs-page.resolver';
import { localeGuard } from './i18n/guards/locale.guard';
import { LocaleService } from './i18n/services/locale.service';

/**
 * Маршруты примеров без локали. Локаль — первый сегмент URL, поэтому весь
 * список живёт внутри `path: ':locale'`.
 */
const demoRoutes: Routes = [
  {
    path: 'docs/core/i18n',
    loadComponent: () =>
      import('./demos/core/i18n/pages/i18n-demo').then((m) => m.I18nDemo),
  },
  {
    path: 'docs/core/video-service',
    loadComponent: () =>
      import('./demos/core/video-service/pages/video-service-demo').then(
        (m) => m.VideoServiceDemo,
      ),
  },
  {
    path: 'docs/controls/play-button',
    loadComponent: () =>
      import('./demos/controls/play-button/pages/play-button-demo').then(
        (m) => m.PlayButtonDemo,
      ),
  },
  {
    path: 'docs/controls/volume-slider',
    loadComponent: () =>
      import('./demos/controls/volume-slider/pages/volume-slider-demo').then(
        (m) => m.VolumeSliderDemo,
      ),
  },
  {
    path: 'docs/controls/time-display',
    loadComponent: () =>
      import('./demos/controls/time-display/pages/time-display-demo').then(
        (m) => m.TimeDisplayDemo,
      ),
  },
  {
    path: 'docs/controls/fullscreen-button',
    loadComponent: () =>
      import('./demos/controls/fullscreen-button/pages/fullscreen-button-demo').then(
        (m) => m.FullscreenButtonDemo,
      ),
  },
  {
    path: 'docs/controls/buffering-indicator',
    loadComponent: () =>
      import('./demos/controls/buffering-indicator/pages/buffering-indicator-demo').then(
        (m) => m.BufferingIndicatorDemo,
      ),
  },
  {
    path: 'docs/timeline/timeline',
    loadComponent: () =>
      import('./demos/timeline/timeline/pages/timeline-demo').then(
        (m) => m.TimelineDemo,
      ),
  },
  {
    path: 'docs/timeline/timeline-preview',
    loadComponent: () =>
      import('./demos/timeline/timeline-preview/pages/timeline-preview-demo').then(
        (m) => m.TimelinePreviewDemo,
      ),
  },
  {
    path: 'docs/timeline/chapter-markers',
    loadComponent: () =>
      import('./demos/timeline/chapter-markers/pages/chapter-markers-demo').then(
        (m) => m.ChapterMarkersDemo,
      ),
  },
  {
    path: 'docs/extras/click-to-play-overlay',
    loadComponent: () =>
      import('./demos/extras/click-to-play-overlay/pages/click-to-play-overlay-demo').then(
        (m) => m.ClickToPlayOverlayDemo,
      ),
  },
  {
    path: 'docs/extras/error-display',
    loadComponent: () =>
      import('./demos/extras/error-display/pages/error-display-demo').then(
        (m) => m.ErrorDisplayDemo,
      ),
  },
  {
    path: 'docs/extras/speed-control',
    loadComponent: () =>
      import('./demos/extras/speed-control/pages/speed-control-demo').then(
        (m) => m.SpeedControlDemo,
      ),
  },
  {
    path: 'docs/extras/keyboard-shortcuts',
    loadComponent: () =>
      import('./demos/extras/keyboard-shortcuts/pages/keyboard-shortcuts-demo').then(
        (m) => m.KeyboardShortcutsDemo,
      ),
  },
  {
    path: 'docs/extras/gesture',
    loadComponent: () =>
      import('./demos/extras/gesture/pages/gesture-demo').then(
        (m) => m.GestureDemo,
      ),
  },
  {
    path: 'docs/extras/subtitle-renderer',
    loadComponent: () =>
      import('./demos/extras/subtitle-renderer/pages/subtitle-renderer-demo').then(
        (m) => m.SubtitleRendererDemo,
      ),
  },
  {
    path: 'docs/sources/hls-source',
    loadComponent: () =>
      import('./demos/sources/hls-source/pages/hls-source-demo').then(
        (m) => m.HlsSourceDemo,
      ),
  },
  {
    path: 'docs/sources/dash-source',
    loadComponent: () =>
      import('./demos/sources/dash-source/pages/dash-source-demo').then(
        (m) => m.DashSourceDemo,
      ),
  },
  {
    path: 'docs/sources/quality-switcher',
    loadComponent: () =>
      import('./demos/sources/quality-switcher/pages/quality-switcher-demo').then(
        (m) => m.QualitySwitcherDemo,
      ),
  },
  {
    path: 'docs/capture/capture-service',
    loadComponent: () =>
      import('./demos/capture/capture-service/pages/capture-service-demo').then(
        (m) => m.CaptureServiceDemo,
      ),
  },
  {
    path: 'docs/capture/screenshot-button',
    loadComponent: () =>
      import('./demos/capture/screenshot-button/pages/screenshot-button-demo').then(
        (m) => m.ScreenshotButtonDemo,
      ),
  },
  {
    path: 'docs/capture/clip-recorder',
    loadComponent: () =>
      import('./demos/capture/clip-recorder/pages/clip-recorder-demo').then(
        (m) => m.ClipRecorderDemo,
      ),
  },
];

const docsRoutes: Routes = [
  {
    path: 'docs',
    resolve: { docsIndex: docsIndexResolver },
    loadComponent: () =>
      import('./docs/pages/docs-index-page/docs-index-page').then(
        (m) => m.DocsIndexPage,
      ),
  },
  {
    path: 'docs/:pkg',
    resolve: { docsIndex: docsIndexResolver, docsPage: docsPageResolver },
    loadComponent: () =>
      import('./docs/pages/docs-page/docs-page').then((m) => m.DocsPage),
  },
  {
    path: 'docs/:pkg/:brick/api',
    resolve: { docsIndex: docsIndexResolver, docsPage: docsPageResolver },
    loadComponent: () =>
      import('./docs/pages/docs-page/docs-page').then((m) => m.DocsPage),
  },
];

export const appRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    // `/` ведёт на сохранённую локаль, а если выбора ещё не было — на дефолт.
    redirectTo: () => `/${inject(LocaleService).preferredLocale()}`,
  },
  {
    path: ':locale',
    canActivate: [localeGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./home/pages/home').then((m) => m.Home),
      },
      ...demoRoutes,
      ...docsRoutes,
      { path: '**', redirectTo: '' },
    ],
  },
  { path: '**', redirectTo: '' },
];
