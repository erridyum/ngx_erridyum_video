import type { NgxVideoI18n, NgxVideoI18nOverrides } from '../interfaces';

/**
 * Накладывает частичный словарь на базовый.
 *
 * Возвращает новый объект: исходные словари не изменяются, а ключи, которых нет
 * в переопределениях, остаются из `base`.
 */
export function mergeVideoI18n(
  base: NgxVideoI18n,
  overrides: NgxVideoI18nOverrides,
): NgxVideoI18n {
  return mergeObjects(base, overrides) as NgxVideoI18n;
}

function mergeObjects(base: object, overrides: object): object {
  const result = { ...base } as Record<string, unknown>;

  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) {
      continue;
    }

    const baseValue = (base as Record<string, unknown>)[key];
    result[key] =
      isPlainObject(value) && isPlainObject(baseValue)
        ? mergeObjects(baseValue, value)
        : value;
  }

  return result;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
