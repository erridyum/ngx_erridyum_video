import { Injectable, computed, inject, linkedSignal } from '@angular/core';

import { LocaleService } from '../../../../i18n/services/locale.service';
import type { Locale } from '../../../../i18n/types/locale.type';
import {
  I18N_DEMO_DICTIONARIES,
  type I18nDemoMode,
} from '../constants/i18n-demo.constants';

/**
 * Локальное состояние демо локализации: выбранный словарь не меняет словарь
 * всего сайта. Начальный режим повторяет язык страницы, на которой открыт пример.
 */
@Injectable()
export class I18nDemoStore {
  private readonly siteLocale = inject(LocaleService);

  readonly mode = linkedSignal<Locale, I18nDemoMode>({
    source: this.siteLocale.locale,
    computation: (locale) => (locale === 'ru' ? 'ru' : 'en'),
  });

  readonly dictionary = computed(() => I18N_DEMO_DICTIONARIES[this.mode()]);
}
