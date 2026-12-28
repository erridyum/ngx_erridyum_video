import type { NgxVideoI18n } from '../interfaces';

/** Русский словарь строк библиотеки. */
export const NGX_VIDEO_I18N_RU: NgxVideoI18n = {
  errors: {
    aborted: 'Загрузка видео была прервана.',
    network: 'Не удалось загрузить видео из-за ошибки сети.',
    decode: 'Не удалось декодировать видео.',
    'source-not-supported': 'Этот формат видео не поддерживается браузером.',
    'playback-blocked':
      'Браузер заблокировал автовоспроизведение. Нужен клик пользователя.',
    unknown: 'Не удалось воспроизвести видео.',
  },

  controls: {
    bufferingIndicator: {
      loading: 'Загрузка…',
    },
    fullscreenButton: {
      enter: 'Полноэкранный режим',
      exit: 'Выйти из полноэкранного режима',
    },
    playButton: {
      play: 'Воспроизвести',
      pause: 'Пауза',
    },
    timeDisplay: {
      of: 'из',
    },
    volumeSlider: {
      label: 'Громкость',
    },
  },

  timeline: {
    timeline: {
      label: 'Перемотка',
      valueText: '{current} из {duration}',
    },
    chapterMarkers: {
      groupLabel: 'Главы',
      markerLabel: 'Глава: {title}, {time}',
    },
  },

  extras: {
    clickToPlayOverlay: {
      label: 'Воспроизвести видео',
    },
    errorDisplay: {
      retry: 'Повторить',
    },
    speedControl: {
      label: 'Скорость воспроизведения',
    },
  },

  sources: {
    levelFallback: 'Уровень {index}',
    qualitySwitcher: {
      auto: 'Авто',
      label: 'Качество видео',
    },
  },

  capture: {
    errors: {
      unsupported: 'Захват видео не поддерживается в этом окружении.',
      'no-video': 'У видео ещё нет кадра — дождитесь загрузки метаданных.',
      'canvas-failed': 'Не удалось получить кадр через Canvas.',
      'recording-failed': 'Не удалось записать фрагмент видео.',
      'gif-failed': 'Не удалось создать GIF.',
      aborted: 'Запись отменена.',
    },
    clipRecorder: {
      groupLabel: 'Запись клипа',
      start: 'Начать запись',
      stop: 'Остановить',
      startAria: 'Начать запись',
      stopAria: 'Остановить запись',
    },
    screenshotButton: {
      capture: 'Сделать скриншот',
      capturing: 'Сохранение кадра…',
    },
  },
};
