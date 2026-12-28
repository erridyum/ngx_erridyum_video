import type { LandingHeroTitlePart } from './landing-hero-title-part.interface';

/** Одна строка заголовка главной; предложения не разделяются переносом. */
export interface LandingHeroTitleLine {
  readonly parts: readonly LandingHeroTitlePart[];
}
