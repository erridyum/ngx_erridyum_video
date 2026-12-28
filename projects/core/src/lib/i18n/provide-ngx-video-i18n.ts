import {
  computed,
  isSignal,
  signal,
  type Provider,
  type Signal,
} from '@angular/core';

import type { NgxVideoI18n, NgxVideoI18nOverrides } from './interfaces';
import { NGX_VIDEO_I18N } from './ngx-video-i18n.token';
import { mergeVideoI18n } from './utils';

/**
 * Подключает словарь строк библиотеки.
 *
 * Первый аргумент — базовый словарь или сигнал с ним, второй — необязательные
 * частичные переопределения. Неуказанные ключи остаются из базового словаря.
 * Оба аргумента могут быть сигналами, тогда компоненты обновляются при
 * изменении значений.
 *
 * @example
 * ```ts
 * providers: [
 *   provideNgxVideoI18n(NGX_VIDEO_I18N_RU, {
 *     errors: { network: 'Нет соединения с сервером видео.' },
 *   }),
 * ];
 * ```
 */
export function provideNgxVideoI18n(
  i18n: NgxVideoI18n | Signal<NgxVideoI18n>,
  overrides?: NgxVideoI18nOverrides | Signal<NgxVideoI18nOverrides>,
): Provider {
  return {
    provide: NGX_VIDEO_I18N,
    useFactory: () => {
      if (isBaseSignal(i18n)) {
        const base = i18n;
        return computed(() => resolveI18n(base(), readOverrides(overrides)));
      }

      if (isOverridesSignal(overrides)) {
        const base = i18n;
        const overrideSignal = overrides;
        return computed(() => resolveI18n(base, overrideSignal()));
      }

      return signal(resolveI18n(i18n, overrides));
    },
  };
}

function resolveI18n(
  base: NgxVideoI18n,
  overrides: NgxVideoI18nOverrides | undefined,
): NgxVideoI18n {
  return overrides === undefined ? base : mergeVideoI18n(base, overrides);
}

function readOverrides(
  overrides: NgxVideoI18nOverrides | Signal<NgxVideoI18nOverrides> | undefined,
): NgxVideoI18nOverrides | undefined {
  if (overrides === undefined) {
    return undefined;
  }

  return isOverridesSignal(overrides) ? overrides() : overrides;
}

function isBaseSignal(
  value: NgxVideoI18n | Signal<NgxVideoI18n>,
): value is Signal<NgxVideoI18n> {
  return isSignal(value);
}

function isOverridesSignal(
  value: NgxVideoI18nOverrides | Signal<NgxVideoI18nOverrides> | undefined,
): value is Signal<NgxVideoI18nOverrides> {
  return isSignal(value);
}
