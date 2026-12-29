import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';

import { LocaleService } from '../../i18n/services/locale.service';

/**
 * Раскрывающийся блок с кодом примера.
 *
 * Код передаётся строкой и выводится через интерполяцию, поэтому HTML
 * экранируется автоматически и его не нужно вручную оборачивать в `&lt;`.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-code-snippet',
  templateUrl: './code-snippet.html',
  styleUrl: './code-snippet.scss',
})
export class CodeSnippetComponent {
  private readonly i18n = inject(LocaleService);

  /** Подпись в заголовке блока; по умолчанию — из UI-словаря. */
  readonly title = input<string | null>(null);

  /** Открыть блок сразу, без клика. */
  readonly open = input(false);

  /** Код для отображения. */
  readonly code = input.required<string>();

  protected readonly label = computed(
    () => this.title() ?? this.i18n.t('codeTitle'),
  );
}
