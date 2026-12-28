import type { DocsHeading } from './docs-heading.interface';

/** Группа оглавления: заголовок H2 и вложенные в него H3. */
export interface DocsTocGroup {
  readonly heading: DocsHeading;
  readonly children: DocsHeading[];
}
