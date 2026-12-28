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
import type { VideoError } from '@erridyum/ngx-video-core';

/**
 * Карточка с сообщением об ошибке плеера и кнопкой повтора.
 *
 * Показывает то, что передал родитель, и сообщает о клике через Output `retry`.
 * Исправить ошибку, обратиться к медиа-элементу или `VideoService` компонент не
 * пытается.
 *
 * При `error === null` карточки нет в DOM: рендер идёт через `@if`, а пустой
 * хост не перехватывает клики.
 *
 * @example
 * ```html
 * <div class="player">
 *   <video ngxVideo [src]="src"></video>
 *
 *   <ngx-error-display
 *     [error]="video.error()"
 *     (retry)="onRetry()"
 *   />
 * </div>
 * ```
 */
@Component({
  selector: 'ngx-error-display',
  templateUrl: './error-display.component.html',
  styleUrl: './error-display.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorDisplayComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly i18n = inject(NGX_VIDEO_I18N);
  private appliedClasses: readonly string[] = [];

  constructor() {
    effect(() => this.syncCustomClass(this.customClass()));
  }

  /** Ошибка плеера; `null` — карточка не рендерится. */
  readonly error = input.required<VideoError | null>();

  /**
   * Дополнительный CSS-класс для хост-элемента `<ngx-error-display>`.
   *
   * Класс вешается на хост, поэтому потребитель может переопределять
   * CSS-переменные обычными scoped-стилями своего компонента.
   */
  readonly customClass = input('');

  /**
   * Клик по кнопке повтора: решение о повторе принимает родитель.
   *
   * Компонент не вызывает `play()`, `seek()` и другие методы медиа-элемента.
   */
  readonly retry = output<void>();

  /** Текст ошибки из словаря по её коду. */
  protected readonly errorText = computed(() => {
    const error = this.error();
    if (!error) {
      return '';
    }

    return this.i18n().errors[error.code] ?? this.i18n().errors.unknown;
  });

  /** Подпись кнопки повтора из словаря. */
  protected readonly retryLabel = computed(
    () => this.i18n().extras.errorDisplay.retry,
  );

  protected onRetry(): void {
    this.retry.emit();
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
