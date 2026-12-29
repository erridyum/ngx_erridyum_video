import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';

import { NGX_VIDEO_I18N } from '@erridyum/ngx-video-core';
import type { QualityInterface } from '@erridyum/ngx-video-core';

import { QUALITY_AUTO_VALUE } from './constants';

/**
 * Селектор качества видео.
 *
 * Показывает пункт автоматического выбора (подпись из словаря) и доступные
 * уровни в заданном порядке, а на выбор пользователя эмитит `id` уровня или
 * `null` для автоматического выбора. Состояние не хранит, манифесты не парсит и
 * о `VideoService` не знает: качество применяет родитель через Input `level`
 * директивы `HlsSourceDirective`/`DashSourceDirective`.
 *
 * @example
 * ```html
 * <ngx-quality-switcher
 *   [levels]="levels()"
 *   [level]="level()"
 *   (levelChange)="level.set($event)"
 * />
 * ```
 */
@Component({
  selector: 'ngx-quality-switcher',
  templateUrl: './quality-switcher.component.html',
  styleUrl: './quality-switcher.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QualitySwitcherComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly i18n = inject(NGX_VIDEO_I18N);
  private appliedClasses: readonly string[] = [];

  constructor() {
    effect(() => this.syncCustomClass(this.customClass()));
  }

  /**
   * Доступные уровни качества без «auto».
   *
   * Порядок показа сохраняется: компонент ничего не сортирует, не фильтрует и
   * не добавляет отсутствующие уровни.
   */
  readonly levels = input<readonly QualityInterface[]>([]);

  /**
   * `id` выбранного уровня; `null` — автоматический выбор.
   *
   * Если значения нет среди `levels`, выпадающий список показывает Auto, но Output ничего не
   * эмитит: качество нельзя «выдумать».
   */
  readonly level = input<string | null>(null);

  /**
   * Дополнительный CSS-класс для хост-элемента `<ngx-quality-switcher>`.
   *
   * Класс вешается на хост, поэтому потребитель может переопределять
   * CSS-переменные обычными scoped-стилями своего компонента.
   */
  readonly customClass = input('');

  /** Доступное имя нативного `<select>`; по умолчанию берётся из словаря. */
  readonly ariaLabel = input<string | null>(null);

  /**
   * Выбранный `id` уровня или `null` для Auto.
   *
   * Эмитится при нативном событии `change`; решение о применении принимает
   * родитель.
   */
  readonly levelChange = output<string | null>();

  /** Доступное имя выпадающего списка из словаря. */
  protected readonly label = computed(
    () => this.ariaLabel() ?? this.i18n().sources.qualitySwitcher.label,
  );

  /** Подпись пункта Auto из словаря. */
  protected readonly autoLabel = computed(
    () => this.i18n().sources.qualitySwitcher.auto,
  );

  /** Значение пункта Auto в нативном `<select>`. */
  protected readonly autoValue = QUALITY_AUTO_VALUE;

  /**
   * Значение, отмеченное в выпадающем списке.
   *
   * Известный `id` выбирает свой уровень, всё остальное (включая `null` и
   * неизвестный `id`) — Auto.
   */
  protected readonly selectedLevel = computed<string>(() => {
    const level = this.level();

    if (level === null) {
      return QUALITY_AUTO_VALUE;
    }

    return this.levels().some((item) => item.id === level)
      ? level
      : QUALITY_AUTO_VALUE;
  });

  protected onChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    this.levelChange.emit(value === QUALITY_AUTO_VALUE ? null : value);
  }

  /**
   * Синхронизирует классы хоста с `customClass`.
   *
   * Классы, заданные пользователем вручную через `class="..."`, не
   * затрагиваются: удаляются только те, что были добавлены этим Input.
   */
  private syncCustomClass(value: string): void {
    const next = value.split(/\s+/).filter(Boolean);
    const element = this.host.nativeElement;

    for (const name of this.appliedClasses) {
      if (!next.includes(name)) {
        element.classList.remove(name);
      }
    }

    for (const name of next) {
      if (!this.appliedClasses.includes(name)) {
        element.classList.add(name);
      }
    }

    this.appliedClasses = next;
  }
}
