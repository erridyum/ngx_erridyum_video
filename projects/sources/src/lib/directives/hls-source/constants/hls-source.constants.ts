/** Событие hls.js: манифест распарсен, уровни доступны. */
export const HLS_EVENT_MANIFEST_PARSED = 'hlsManifestParsed';

/** Событие hls.js: фактически воспроизводимый уровень сменился. */
export const HLS_EVENT_LEVEL_SWITCHED = 'hlsLevelSwitched';

/** Событие hls.js: сетевая ошибка, ошибка декодирования или манифеста. */
export const HLS_EVENT_ERROR = 'hlsError';

/** `ErrorTypes.NETWORK_ERROR`: не удалось загрузить манифест или сегмент. */
export const HLS_ERROR_TYPE_NETWORK = 'networkError';

/** `ErrorTypes.MEDIA_ERROR`: не удалось декодировать или добавить медиа. */
export const HLS_ERROR_TYPE_MEDIA = 'mediaError';

/** `ErrorDetails.MANIFEST_INCOMPATIBLE_CODECS_ERROR`: кодеки не поддерживаются. */
export const HLS_ERROR_DETAIL_INCOMPATIBLE_CODECS =
  'manifestIncompatibleCodecsError';

/** MIME-тип HLS для проверки нативной поддержки браузера. */
export const HLS_NATIVE_MIME_TYPE = 'application/vnd.apple.mpegurl';

/** Автоматический выбор уровня качества в hls.js. */
export const HLS_AUTO_LEVEL = -1;
