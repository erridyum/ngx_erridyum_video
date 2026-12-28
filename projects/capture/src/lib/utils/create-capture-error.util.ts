import type { CaptureError } from '../interfaces';
import type { CaptureErrorCode } from '../types';

/**
 * Создаёт обычный объект `CaptureError` — так же, как `core` отдаёт
 * `VideoError`, а не наследника `Error`.
 */
export function createCaptureError(
  code: CaptureErrorCode,
  cause?: unknown,
): CaptureError {
  return cause === undefined ? { code } : { code, cause };
}
