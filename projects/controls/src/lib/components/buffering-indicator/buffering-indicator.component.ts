import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  TemplateRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { NGX_VIDEO_I18N } from '@erridyum/ngx-video-core';
import type { VideoState } from '@erridyum/ngx-video-core';

/**
 * Индикатор загрузки (спиннер).
 *
 * Показывается, когда переданное состояние равно `buffering`. Момент включения
 * буферизации определяет `VideoService`, а не компонент: он только отражает
 * состояние и ничего не решает сам.
 *
 * @example
 * ```html
 * <ngx-buffering-indicator [state]="video.state()" />
 * ```
 */
@Component({
  selector: 'ngx-buffering-indicator',
  imports: [NgTemplateOutlet],
  templateUrl: './buffering-indicator.component.html',
  styleUrl: './buffering-indicator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BufferingIndicatorComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly i18n = inject(NGX_VIDEO_I18N);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly show = signal(false);
  private appliedClasses: readonly string[] = [];

  constructor() {
    effect(() => this.syncCustomClass(this.customClass()));

    effect((onCleanup) => {
      const buffering = this.state() === 'buffering';
      const rawDelay = this.delay();
      const delay = Number.isFinite(rawDelay) ? Math.max(rawDelay, 0) : 0;

      /*
       * На сервере таймер не нужен: отдаём индикатор сразу, если состояние
       * уже buffering. В браузере задержка защищает от мигания спиннера.
       */
      if (buffering && this.isBrowser && delay > 0) {
        const timer = setTimeout(() => this.show.set(true), delay);
        onCleanup(() => clearTimeout(timer));
        return;
      }

      this.show.set(buffering);
    });
  }

  /** Текущее состояние плеера; индикатор виден только при `buffering`. */
  readonly state = input.required<VideoState>();

  /**
   * Задержка появления в миллисекундах.
   *
   * Защищает от мигания при короткой буферизации: индикатор появится, только
   * если состояние `buffering` длится дольше указанного времени. По умолчанию
   * `0` — показывать сразу. Отрицательные и некорректные значения считаются
   * нулём.
   */
  readonly delay = input(0);

  /**
   * Дополнительный CSS-класс для хост-элемента `<ngx-buffering-indicator>`.
   *
   * Класс вешается на хост, поэтому потребитель может стилизовать компонент
   * обычными scoped-стилями своего компонента — без `::ng-deep` и без
   * глобальных стилей. CSS-переменные с хоста наследуются внутрь.
   */
  readonly customClass = input('');

  /**
   * Пользовательский визуальный индикатор вместо стандартного спиннера.
   *
   * Шаблон заменяет только визуальную часть: обёртка с `role="status"` и
   * скрытым текстом из словаря остаётся за компонентом. Содержимое шаблона
   * помечается `aria-hidden="true"`, потому что о загрузке уже сообщает
   * скрытый текст. Контекст в шаблон не передаётся.
   *
   * Собственные `@keyframes` задаются в стилях компонента-потребителя:
   * Angular скоупит их вместе с шаблоном, поэтому имя анимации можно писать
   * литералом. Это закрывает ограничение стандартного спиннера, у которого
   * имя keyframes зашито.
   */
  readonly indicatorTemplate = input<TemplateRef<void> | null>(null);

  /** Виден ли индикатор с учётом задержки появления. */
  protected readonly visible = this.show.asReadonly();

  /** Текст для скринридера из словаря. */
  protected readonly loadingText = computed(
    () => this.i18n().controls.bufferingIndicator.loading,
  );

  /**
   * Синхронизирует классы хоста с `customClass`.
   *
   * Классы, которые пользователь задал на элементе вручную (`class="..."`),
   * не затрагиваются: удаляются только те, что были добавлены этим Input.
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
