import type { DemoGroupId } from '../../types/demo-group-id.type';
import type { LandingFeature } from './landing-feature.interface';
import type { LandingHeroTitleLine } from './landing-hero-title-line.interface';

/**
 * Тексты вводной страницы. Контентная локализация без `@angular/localize`:
 * два набора лежат рядом и проверяются типом `LandingContent`.
 */
export interface LandingContent {
  readonly heroEyebrow: string;
  readonly heroTitle: readonly LandingHeroTitleLine[];
  readonly heroSubtitle: readonly string[];
  readonly ctaDocs: string;
  readonly facts: readonly string[];
  readonly featuresTitle: string;
  readonly featuresSubtitle: string;
  readonly features: readonly LandingFeature[];
  readonly packagesTitle: string;
  readonly packagesSubtitle: string;
  readonly packageDescriptions: Readonly<Record<DemoGroupId, string>>;
  readonly docsLink: string;
  readonly quickStartTitle: string;
  readonly quickStartSubtitle: string;
  readonly installLabel: string;
  readonly usageLabel: string;
}
