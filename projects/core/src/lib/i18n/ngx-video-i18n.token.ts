import { InjectionToken, signal, type Signal } from '@angular/core';

import { NGX_VIDEO_I18N_EN } from './constants';
import type { NgxVideoI18n } from './interfaces';

/** Словарь строк библиотеки в виде сигнала, чтобы язык менялся реактивно. */
export const NGX_VIDEO_I18N = new InjectionToken<Signal<NgxVideoI18n>>(
  'NGX_VIDEO_I18N',
  {
    providedIn: 'root',
    factory: () => signal(NGX_VIDEO_I18N_EN),
  },
);
