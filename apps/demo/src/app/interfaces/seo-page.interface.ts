import type { SeoBreadcrumb } from './seo-breadcrumb.interface';
import type { SeoSoftwareSourceCode } from './seo-software-source-code.interface';
import type { SeoPageType } from '../types/seo-page-type.type';

/** Метаданные страницы: заголовок, описание, тип, крошки и данные пакета. */
export interface SeoPage {
  readonly title: string;
  readonly description?: string;
  readonly type?: SeoPageType;
  readonly breadcrumbs?: readonly SeoBreadcrumb[];
  readonly softwareSourceCode?: SeoSoftwareSourceCode;
}
