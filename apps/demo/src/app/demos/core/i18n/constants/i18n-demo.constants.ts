import {
  NGX_VIDEO_I18N_EN,
  NGX_VIDEO_I18N_RU,
  mergeVideoI18n,
  type NgxVideoI18n,
} from '@erridyum/ngx-video-core';

import type { Locale } from '../../../../i18n/types/locale.type';

export const I18N_DEMO_MODE_IDS = ['en', 'ru', 'de', 'custom'] as const;

export type I18nDemoMode = (typeof I18N_DEMO_MODE_IDS)[number];

export interface I18nDemoExampleCopy {
  readonly title: string;
  readonly text: string;
}

export interface I18nDemoCopy {
  readonly title: string;
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly languageLabel: string;
  readonly codeTitle: string;
  readonly previewTitle: string;
  readonly tableCaption: string;
  readonly keyColumn: string;
  readonly valueColumn: string;
  readonly showError: string;
  readonly modes: Readonly<Record<I18nDemoMode, string>>;
  readonly examples: {
    readonly ready: I18nDemoExampleCopy;
    readonly own: I18nDemoExampleCopy;
    readonly single: I18nDemoExampleCopy;
    readonly runtime: I18nDemoExampleCopy;
  };
}

/** Словари для переключателя; немецкий и «своя ошибка» собраны частичными overrides. */
export const I18N_DEMO_DICTIONARIES: Readonly<
  Record<I18nDemoMode, NgxVideoI18n>
> = {
  en: NGX_VIDEO_I18N_EN,
  ru: NGX_VIDEO_I18N_RU,
  de: mergeVideoI18n(NGX_VIDEO_I18N_EN, {
    errors: {
      network: 'Das Video konnte nicht geladen werden.',
    },
    controls: {
      playButton: {
        play: 'Abspielen',
        pause: 'Pause',
      },
      fullscreenButton: {
        enter: 'Vollbild',
      },
    },
    extras: {
      errorDisplay: {
        retry: 'Erneut versuchen',
      },
    },
    sources: {
      qualitySwitcher: {
        auto: 'Automatisch',
      },
    },
  }),
  custom: mergeVideoI18n(NGX_VIDEO_I18N_RU, {
    errors: {
      network: 'Видео недоступно. Проверьте соединение и обновите страницу.',
    },
  }),
};

export const I18N_DEMO_COPY: Readonly<Record<Locale, I18nDemoCopy>> = {
  ru: {
    title: 'Локализация',
    useCases: [
      'Посмотреть, как один словарь меняет подписи компонентов и сообщения об ошибках.',
      'Подключить свой язык или переопределить отдельную строку.',
    ],
    hint: 'Выберите словарь: карточка ошибки и таблица ниже получают строки через NGX_VIDEO_I18N. В примере токен переопределён только для этой страницы, поэтому остальной сайт язык не меняет.',
    languageLabel: 'Словарь',
    codeTitle: 'Код',
    previewTitle: 'Результат',
    tableCaption: 'Строки выбранного словаря',
    keyColumn: 'Ключ',
    valueColumn: 'Значение',
    showError: 'Показать ошибку',
    modes: {
      en: 'English',
      ru: 'Русский',
      de: 'Deutsch (частично)',
      custom: 'Русский + своя ошибка',
    },
    examples: {
      ready: {
        title: 'Готовый словарь',
        text: 'Английский словарь работает по умолчанию. Русский подключается одним провайдером.',
      },
      own: {
        title: 'Свой язык',
        text: 'Для нового языка можно взять английскую базу и переопределить только переведённые ключи — остальные останутся английскими.',
      },
      single: {
        title: 'Одна строка',
        text: 'Второй аргумент provideNgxVideoI18n() — глубокий partial: можно изменить одно сообщение, не копируя весь словарь.',
      },
      runtime: {
        title: 'Переключение языка',
        text: 'Храните выбранный словарь в сигнале и передайте его в provideNgxVideoI18n(). Компоненты обновятся без перезагрузки.',
      },
    },
  },
  en: {
    title: 'Localization',
    useCases: [
      'See how one dictionary changes component labels and error messages.',
      'Connect your own language or override a single string.',
    ],
    hint: 'Pick a dictionary: the error card and the table below read strings through NGX_VIDEO_I18N. The demo overrides the token only for this page, so the rest of the site keeps its language.',
    languageLabel: 'Dictionary',
    codeTitle: 'Code',
    previewTitle: 'Result',
    tableCaption: 'Strings from the selected dictionary',
    keyColumn: 'Key',
    valueColumn: 'Value',
    showError: 'Show error',
    modes: {
      en: 'English',
      ru: 'Russian',
      de: 'Deutsch (partial)',
      custom: 'Russian + custom error',
    },
    examples: {
      ready: {
        title: 'Ready-made dictionary',
        text: 'The English dictionary works by default. Russian is enabled with a single provider.',
      },
      own: {
        title: 'Your own language',
        text: 'For a new language, start from the English base and override only the translated keys — the rest stays English.',
      },
      single: {
        title: 'One string',
        text: 'The second argument of provideNgxVideoI18n() is a deep partial: change one message without copying the whole dictionary.',
      },
      runtime: {
        title: 'Language switching',
        text: 'Keep the selected dictionary in a signal and pass it to provideNgxVideoI18n(). Components update without a reload.',
      },
    },
  },
};
