import type { NgxVideoI18n } from '../interfaces';

/** Английский словарь строк библиотеки; используется по умолчанию. */
export const NGX_VIDEO_I18N_EN: NgxVideoI18n = {
  errors: {
    aborted: 'Video loading was interrupted.',
    network: 'The video could not be loaded due to a network error.',
    decode: 'The video could not be decoded.',
    'source-not-supported':
      'This video format is not supported by the browser.',
    'playback-blocked':
      'The browser blocked autoplay. A user click is required.',
    unknown: 'The video could not be played.',
  },

  controls: {
    bufferingIndicator: {
      loading: 'Loading…',
    },
    fullscreenButton: {
      enter: 'Fullscreen',
      exit: 'Exit fullscreen',
    },
    playButton: {
      play: 'Play',
      pause: 'Pause',
    },
    timeDisplay: {
      of: 'of',
    },
    volumeSlider: {
      label: 'Volume',
    },
  },

  timeline: {
    timeline: {
      label: 'Seek',
      valueText: '{current} of {duration}',
    },
    chapterMarkers: {
      groupLabel: 'Chapters',
      markerLabel: 'Chapter: {title}, {time}',
    },
  },

  extras: {
    clickToPlayOverlay: {
      label: 'Play video',
    },
    errorDisplay: {
      retry: 'Retry',
    },
    speedControl: {
      label: 'Playback speed',
    },
  },

  sources: {
    levelFallback: 'Level {index}',
    qualitySwitcher: {
      auto: 'Auto',
      label: 'Video quality',
    },
  },

  capture: {
    errors: {
      unsupported: 'Video capture is not supported in this environment.',
      'no-video': 'The video has no frame yet — wait for metadata to load.',
      'canvas-failed': 'Could not read the frame through Canvas.',
      'recording-failed': 'Could not record a video clip.',
      'gif-failed': 'Could not create the GIF.',
      aborted: 'Recording was cancelled.',
    },
    clipRecorder: {
      groupLabel: 'Clip recording',
      start: 'Start recording',
      stop: 'Stop',
      startAria: 'Start recording',
      stopAria: 'Stop recording',
    },
    screenshotButton: {
      capture: 'Take screenshot',
      capturing: 'Saving frame…',
    },
  },
};
