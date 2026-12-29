import type { DemoGroup } from '../interfaces/demo-group.interface';

/**
 * Реестр сайта: используется главной для карточек пакетов.
 * У каждого кирпича два адреса — пример (`path`) и API-справка,
 * которую вкладки строят как `<path>/api`.
 */
export const DEMO_GROUPS: readonly DemoGroup[] = [
  {
    id: 'core',
    title: 'Core',
    pkg: '@erridyum/ngx-video-core',
    docsPath: 'docs/core',
    demos: [
      {
        id: 'i18n',
        path: 'docs/core/i18n',
        title: 'Localization',
        titleKey: 'localizationTitle',
      },
      {
        id: 'video-service',
        path: 'docs/core/video-service',
        title: 'VideoService',
      },
    ],
  },
  {
    id: 'controls',
    title: 'Controls',
    pkg: '@erridyum/ngx-video-controls',
    docsPath: 'docs/controls',
    demos: [
      {
        id: 'play-button',
        path: 'docs/controls/play-button',
        title: 'PlayButton',
      },
      {
        id: 'volume-slider',
        path: 'docs/controls/volume-slider',
        title: 'VolumeSlider',
      },
      {
        id: 'time-display',
        path: 'docs/controls/time-display',
        title: 'TimeDisplay',
      },
      {
        id: 'fullscreen-button',
        path: 'docs/controls/fullscreen-button',
        title: 'FullscreenButton',
      },
      {
        id: 'buffering-indicator',
        path: 'docs/controls/buffering-indicator',
        title: 'BufferingIndicator',
      },
    ],
  },
  {
    id: 'timeline',
    title: 'Timeline',
    pkg: '@erridyum/ngx-video-timeline',
    docsPath: 'docs/timeline',
    demos: [
      {
        id: 'timeline',
        path: 'docs/timeline/timeline',
        title: 'Timeline',
      },
      {
        id: 'timeline-preview',
        path: 'docs/timeline/timeline-preview',
        title: 'TimelinePreview',
      },
      {
        id: 'chapter-markers',
        path: 'docs/timeline/chapter-markers',
        title: 'ChapterMarkers',
      },
    ],
  },
  {
    id: 'extras',
    title: 'Extras',
    pkg: '@erridyum/ngx-video-extras',
    docsPath: 'docs/extras',
    demos: [
      {
        id: 'click-to-play-overlay',
        path: 'docs/extras/click-to-play-overlay',
        title: 'ClickToPlayOverlay',
      },
      {
        id: 'error-display',
        path: 'docs/extras/error-display',
        title: 'ErrorDisplay',
      },
      {
        id: 'speed-control',
        path: 'docs/extras/speed-control',
        title: 'SpeedControl',
      },
      {
        id: 'keyboard-shortcuts',
        path: 'docs/extras/keyboard-shortcuts',
        title: 'KeyboardShortcuts',
      },
      {
        id: 'gesture',
        path: 'docs/extras/gesture',
        title: 'Gesture',
      },
      {
        id: 'subtitle-renderer',
        path: 'docs/extras/subtitle-renderer',
        title: 'SubtitleRenderer',
      },
    ],
  },
  {
    id: 'sources',
    title: 'Sources',
    pkg: '@erridyum/ngx-video-sources',
    docsPath: 'docs/sources',
    demos: [
      {
        id: 'hls-source',
        path: 'docs/sources/hls-source',
        title: 'HlsSource',
      },
      {
        id: 'dash-source',
        path: 'docs/sources/dash-source',
        title: 'DashSource',
      },
      {
        id: 'quality-switcher',
        path: 'docs/sources/quality-switcher',
        title: 'QualitySwitcher',
      },
    ],
  },
  {
    id: 'capture',
    title: 'Capture',
    pkg: '@erridyum/ngx-video-capture',
    docsPath: 'docs/capture',
    demos: [
      {
        id: 'capture-service',
        path: 'docs/capture/capture-service',
        title: 'CaptureService',
      },
      {
        id: 'screenshot-button',
        path: 'docs/capture/screenshot-button',
        title: 'ScreenshotButton',
      },
      {
        id: 'clip-recorder',
        path: 'docs/capture/clip-recorder',
        title: 'ClipRecorder',
      },
    ],
  },
];
