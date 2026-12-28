import type { VideoErrorCode } from '../../types';

/**
 * Коды ошибок захвата, для которых в общем словаре есть сообщения.
 *
 * Список повторяет `CaptureErrorCode` из `@erridyum/ngx-video-capture`: ядро
 * не зависит от пакета capture, но общий словарь должен покрывать обе группы
 * ошибок. При изменении кодов ошибок захвата обновите и этот тип.
 */
export type NgxVideoI18nCaptureErrorCode =
  | 'unsupported'
  | 'no-video'
  | 'canvas-failed'
  | 'recording-failed'
  | 'gif-failed'
  | 'aborted';

/**
 * Пользовательские строки всей библиотеки.
 *
 * Тексты сгруппированы по пакетам и компонентам. Шаблоны с фигурными
 * скобками заполняются через `formatVideoI18n`.
 */
export interface NgxVideoI18n {
  /** Тексты ошибок `VideoError` по коду. */
  readonly errors: Readonly<Record<VideoErrorCode, string>>;

  readonly controls: {
    readonly bufferingIndicator: {
      readonly loading: string;
    };
    readonly fullscreenButton: {
      readonly enter: string;
      readonly exit: string;
    };
    readonly playButton: {
      readonly play: string;
      readonly pause: string;
    };
    readonly timeDisplay: {
      readonly of: string;
    };
    readonly volumeSlider: {
      readonly label: string;
    };
  };

  readonly timeline: {
    readonly timeline: {
      readonly label: string;
      /** Шаблон: `{current}` и `{duration}`. */
      readonly valueText: string;
    };
    readonly chapterMarkers: {
      readonly groupLabel: string;
      /** Шаблон: `{title}` и `{time}`. */
      readonly markerLabel: string;
    };
  };

  readonly extras: {
    readonly clickToPlayOverlay: {
      readonly label: string;
    };
    readonly errorDisplay: {
      readonly retry: string;
    };
    readonly speedControl: {
      readonly label: string;
    };
  };

  readonly sources: {
    /** Шаблон подписи уровня, если у него нет высоты и названия: `{index}`. */
    readonly levelFallback: string;
    readonly qualitySwitcher: {
      readonly auto: string;
      readonly label: string;
    };
  };

  readonly capture: {
    readonly errors: Readonly<Record<NgxVideoI18nCaptureErrorCode, string>>;
    readonly clipRecorder: {
      readonly groupLabel: string;
      readonly start: string;
      readonly stop: string;
      readonly startAria: string;
      readonly stopAria: string;
    };
    readonly screenshotButton: {
      readonly capture: string;
      readonly capturing: string;
    };
  };
}

type DeepPartial<T> = T extends string
  ? T
  : { readonly [K in keyof T]?: DeepPartial<T[K]> };

/**
 * Частичный словарь: можно переопределить только нужные строки.
 *
 * Неуказанные ключи берутся из базового словаря при подключении.
 */
export type NgxVideoI18nOverrides = DeepPartial<NgxVideoI18n>;
