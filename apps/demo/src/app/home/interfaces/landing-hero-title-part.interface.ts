/** Часть заголовка главной; `brand` запрещает перенос внутри фрагмента. */
export interface LandingHeroTitlePart {
  readonly text: string;
  readonly brand?: boolean;
}
