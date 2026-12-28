import { formatTime, formatVideoI18n } from '@erridyum/ngx-video-core';

import type { ChapterInterface } from '../interfaces';

/** Подпись маркера главы для скринридера по шаблону словаря. */
export const chapterLabel = (
  chapter: ChapterInterface,
  template: string,
): string =>
  formatVideoI18n(template, {
    title: chapter.title,
    time: formatTime(chapter.time),
  });
