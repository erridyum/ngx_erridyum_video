import type { VideoErrorCode } from '../types';

/**
 * Нормализованная ошибка плеера.
 *
 * Публичный контракт: структура полей не меняется в минорных версиях пакета.
 * Текста для пользователя здесь нет: его подставляет интерфейс по `code` из
 * словаря `NGX_VIDEO_I18N`.
 */
export interface VideoError {
  /** Машинно-читаемый код — используйте его для логики и локализации. */
  readonly code: VideoErrorCode;
  /** Исходная ошибка: `MediaError`, `DOMException` или что-то ещё. */
  readonly cause?: unknown;
}
