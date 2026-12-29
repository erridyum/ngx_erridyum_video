import type { Locale } from '../i18n/types/locale.type';

const BYTE_UNITS: Readonly<
  Record<Locale, { bytes: string; kb: string; mb: string }>
> = {
  ru: { bytes: 'Б', kb: 'КБ', mb: 'МБ' },
  en: { bytes: 'B', kb: 'KB', mb: 'MB' },
};

/** Размер файла в удобных единицах для указанной локали. */
export function formatBytes(size: number, locale: Locale = 'en'): string {
  const units = BYTE_UNITS[locale];

  if (size < 1024) {
    return `${size} ${units.bytes}`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} ${units.kb}`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} ${units.mb}`;
}
