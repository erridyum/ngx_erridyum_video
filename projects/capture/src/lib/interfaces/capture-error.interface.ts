import type { CaptureErrorCode } from '../types';

/**
 * Ошибка захвата.
 *
 * Структура повторяет `VideoError` из `core`: `code` — машинный контракт,
 * `cause` — исходная ошибка. Текста для пользователя здесь нет: его
 * подставляет интерфейс по коду из словаря `NGX_VIDEO_I18N`.
 */
export interface CaptureError {
  /** Машинно-читаемый код — используйте его для логики и локализации. */
  readonly code: CaptureErrorCode;
  /** Исходная ошибка: `DOMException`, `Error` или что-то ещё. */
  readonly cause?: unknown;
}
