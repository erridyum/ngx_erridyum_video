# SpeedControl

Выпадающий список для выбора скорости воспроизведения: показывает текущее
значение и сообщает о выборе нового. Скорость к видео не применяет — это делает
родитель, обычно через `VideoService.setPlaybackRate()`.

Селектор: `ngx-speed-control`.

## Когда использовать

- Дать пользователю выбрать скорость воспроизведения.

## Назначение и границы ответственности

- показывает текущую скорость в нативном `<select>`;
- строит список опций из `rates` в заданном порядке, без дублей;
- добавляет текущую скорость в конец списка, если её нет среди `rates`;
- сообщает о выборе Output `rateChange` только конечным положительным числом;
- поддерживает `customClass` и CSS-переменные `--ngx-speed-*`.

## Импорт

```ts
import { SpeedControlComponent } from '@erridyum/ngx-video-extras';
```

## Использование

```html
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-speed-control [playbackRate]="video.playbackRate()" (rateChange)="onRateChange($event)" />
</div>
```

```ts
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { SpeedControlComponent } from '@erridyum/ngx-video-extras';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, SpeedControlComponent],
  templateUrl: './player.component.html',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';

  protected onRateChange(rate: number): void {
    this.video.setPlaybackRate(rate);
  }
}
```

Компонент только эмитит выбранное значение. Применение скорости, проверка
поддержки браузером и синхронизация с сервисом — ответственность родителя.

## Inputs

| Input          | Тип                 | По умолчанию       | Описание                                   |
| -------------- | ------------------- | ------------------ | ------------------------------------------ |
| `playbackRate` | `number`            | — (required)       | Текущая скорость воспроизведения           |
| `rates`        | `readonly number[]` | `[0.5, 1, 1.5, 2]` | Доступные скорости в порядке показа        |
| `customClass`  | `string`            | `''`               | Дополнительный CSS-класс для хост-элемента |

## Outputs

| Output       | Тип      | Описание                                  |
| ------------ | -------- | ----------------------------------------- |
| `rateChange` | `number` | Выбранная скорость. Применяет её родитель |

## Поведение

- Опции строятся из `rates` в том порядке, в котором они переданы. Дубликаты
  удаляются: повторная скорость не создаёт вторую опцию.
- В список попадают только положительные конечные числа из `rates` — например,
  `0.5`, `1.5` или `2`. Такую скорость можно показать и применить.
- Если `playbackRate` — положительное конечное число и его нет в `rates`, оно
  добавляется в конец списка. При некорректном `playbackRate` в списке остаются
  только корректные `rates`, а выбранным становится первый доступный пункт; если
  корректных пунктов нет, список остаётся пустым.
- Подписи опций — `0.5x`, `1x`, `1.5x`, `2x`: число и суффикс `x`.
- Значение читается при нативном событии `change` и приводится через `Number`.
  Эмитится конечное положительное число.
- Компонент не хранит выбранное значение и не возвращает выбор в списке
  принудительно: отображаемые пункты и отмеченный пункт вычисляются из
  `playbackRate` и `rates`. После `change` родитель должен применить значение и
  обновить `playbackRate`; если он этого не сделает, Input останется прежним, а
  выпадающий список может показывать выбранный пользователем пункт до следующего
  изменения Input.

## Список скоростей

Через `rates` можно задать свой набор. Например, для замедленного просмотра и
ускорения:

```ts
readonly rates = [0.25, 1, 3] as const;
```

```html
<ngx-speed-control [playbackRate]="video.playbackRate()" [rates]="rates" (rateChange)="onRateChange($event)" />
```

Если текущая скорость равна `1.5`, а в `rates` её нет, выпадающий список покажет
`0.25x`, `1x`, `3x`, `1.5x` — добавленную в конец текущую скорость.

## Локализация

Доступное имя выпадающего списка берётся из общего словаря `NGX_VIDEO_I18N` по ключу
`extras.speedControl.label`. Подписи опций (`0.5x`, `1x`, …) состоят из числа и
технического суффикса `x` и не переводятся. Подключение русского словаря и свой
язык — в [README пакета](../../../../README.md#локализация).

## CSS-переменные

Все значения заданы в `:host`, поэтому компонент работает из коробки и
переопределяется без правки исходников.

| Переменная                  | По умолчанию               | Описание                              |
| --------------------------- | -------------------------- | ------------------------------------- |
| `--ngx-speed-bg`            | `rgba(0, 0, 0, 0.6)`       | Фон выпадающего списка                |
| `--ngx-speed-color`         | `#ffffff`                  | Цвет текста и рамки при наведении     |
| `--ngx-speed-border-color`  | `rgba(255, 255, 255, 0.3)` | Цвет рамки в покое                    |
| `--ngx-speed-border-radius` | `0.375rem`                 | Скругление выпадающего списка         |
| `--ngx-speed-padding`       | `0.25rem 0.5rem`           | Внутренние отступы выпадающего списка |
| `--ngx-speed-font-size`     | `0.8125rem`                | Размер шрифта                         |
| `--ngx-speed-focus-color`   | `#60a5fa`                  | Цвет outline при фокусе с клавиатуры  |
| `--ngx-speed-transition`    | `0.15s ease`               | Переход рамки и фона                  |

## Стилизация

Переопределение на самом компоненте:

```scss
ngx-speed-control {
  --ngx-speed-bg: #111827;
  --ngx-speed-border-radius: 999px;
  --ngx-speed-focus-color: #34d399;
}
```

Через `customClass` — класс вешается на **хост-элемент**
`<ngx-speed-control>`:

```html
<ngx-speed-control customClass="my-speed" [playbackRate]="video.playbackRate()" [rates]="rates" (rateChange)="onRateChange($event)" />
```

```scss
/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-speed {
  --ngx-speed-bg: #064e3b;
  --ngx-speed-color: #d1fae5;
  --ngx-speed-border-color: #059669;
  --ngx-speed-border-radius: 999px;
  --ngx-speed-padding: 0.375rem 0.75rem;
  --ngx-speed-font-size: 0.875rem;
  --ngx-speed-focus-color: #34d399;
}
```

`customClass` не затрагивает классы, заданные на элементе вручную:
`<ngx-speed-control class="layout-wide" customClass="my-speed">` сохранит оба
класса.

## Доступность

- Используется нативный `<select>`: клавиатура, поиск по первой букве, фокус и
  семантика работают без дополнительного кода.
- У выпадающего списка постоянный `aria-label` из словаря (`extras.speedControl.label`) —
  подпись не теряется, если рядом нет визуального `<label>`.
- Видимый `:focus-visible` outline с настраиваемым цветом
  `--ngx-speed-focus-color`.
- При `prefers-reduced-motion: reduce` переход рамки и фона отключается.
- Если `playbackRate` корректен, он есть в списке и отмечен; при некорректном
  значении выбирается первый доступный пункт, а при пустом списке выбранной
  опции нет.

## SSR

Компонент не использует `window`, `document` и медиа-API. Единственное
обращение к DOM — синхронизация классов хоста через `ElementRef` в `effect()`;
на сервере Angular предоставляет элемент так же, как в браузере. Разметка
`<select>` безопасно рендерится на сервере; событие `change` возникает только в
браузере.

---

[README пакета](../../../../README.md)
