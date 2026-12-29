# FullscreenButton

Кнопка входа и выхода из полноэкранного режима. Показывает иконку и подпись по
Input `fullscreen` и сообщает наружу о клике.

Селектор: `ngx-fullscreen-button`.

## Когда использовать

- Добавить в плеер кнопку полноэкранного режима.

## Назначение и границы ответственности

- выбирает иконку, подпись и `aria-pressed` по Input `fullscreen`;
- обрабатывает клик и эмитит Output `toggle`;
- поддерживает `customClass` и собственную иконку через `iconTemplate`.

## Импорт

```ts
import { FullscreenButtonComponent } from '@erridyum/ngx-video-controls';
```

## Использование

```html
<video ngxVideo [src]="src"></video>

<ngx-fullscreen-button [fullscreen]="video.fullscreen()" (toggle)="video.toggleFullscreen()" />
```

Если панель управления должна оставаться видимой в полноэкранном режиме,
запрашивайте fullscreen на контейнере плеера, а не на `<video>`. Пример с
локальным сигналом и `fullscreenchange` — в
[README пакета](../../../../README.md#сборка-плеера-из-контролов).

## Inputs

| Input          | Тип                                                | По умолчанию | Описание                                                                                           |
| -------------- | -------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------- |
| `fullscreen`   | `boolean`                                          | — (required) | Включён ли полноэкранный режим: определяет иконку и подпись                                        |
| `customClass`  | `string`                                           | `''`         | Дополнительный CSS-класс для хост-элемента `<ngx-fullscreen-button>`                               |
| `ariaLabel`    | `string \| null`                                   | `null`       | Переопределение `aria-label`; по умолчанию из словаря (`controls.fullscreenButton.enter` / `exit`) |
| `iconTemplate` | `TemplateRef<FullscreenButtonIconContext> \| null` | `null`       | Пользовательская иконка вместо стандартной                                                         |

## Outputs

| Output   | Тип    | Описание                                                                                                           |
| -------- | ------ | ------------------------------------------------------------------------------------------------------------------ |
| `toggle` | `void` | Клик по кнопке. Может совпадать с именем нативного DOM-события `toggle` — это безопасно, так как элемент кастомный |

## Поведение по состояниям

| `fullscreen` | Иконка     | `aria-pressed` | `aria-label` из словаря           |
| ------------ | ---------- | -------------- | --------------------------------- |
| `false`      | развернуть | `false`        | `controls.fullscreenButton.enter` |
| `true`       | свернуть   | `true`         | `controls.fullscreenButton.exit`  |

## CSS-переменные

Все значения заданы в `:host`, поэтому контрол работает из коробки и
переопределяется без правки исходников.

| Переменная                       | По умолчанию         | Описание                                          |
| -------------------------------- | -------------------- | ------------------------------------------------- |
| `--ngx-fullscreen-size`          | `48px`               | Размер кнопки (квадрат)                           |
| `--ngx-fullscreen-icon-size`     | `55%`                | Размер стандартной SVG-иконки относительно кнопки |
| `--ngx-fullscreen-color`         | `#ffffff`            | Цвет иконки                                       |
| `--ngx-fullscreen-bg`            | `rgba(0, 0, 0, 0.7)` | Фон кнопки                                        |
| `--ngx-fullscreen-hover-bg`      | `rgba(0, 0, 0, 0.9)` | Фон при наведении                                 |
| `--ngx-fullscreen-border-radius` | `50%`                | Скругление                                        |
| `--ngx-fullscreen-transition`    | `0.15s ease`         | Переход фона и цвета                              |

`--ngx-fullscreen-icon-size` действует только на стандартную SVG-иконку.
Содержимое `iconTemplate` компонент не масштабирует — его размер задаётся вашими
стилями.

## Стилизация

Переопределение на самом компоненте:

```scss
ngx-fullscreen-button {
  --ngx-fullscreen-size: 40px;
  --ngx-fullscreen-bg: transparent;
  --ngx-fullscreen-hover-bg: rgba(255, 255, 255, 0.15);
  --ngx-fullscreen-border-radius: 8px;
}
```

Через `customClass` — класс вешается на **хост-элемент** `<ngx-fullscreen-button>`:

```html
<ngx-fullscreen-button customClass="my-fullscreen" [fullscreen]="video.fullscreen()" (toggle)="video.toggleFullscreen()" />
```

```scss
/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-fullscreen {
  --ngx-fullscreen-size: 40px;
  --ngx-fullscreen-color: #34d399;
  --ngx-fullscreen-bg: #1f2937;
  --ngx-fullscreen-hover-bg: #374151;
  --ngx-fullscreen-border-radius: 8px;
}
```

`customClass` не затрагивает классы, заданные на элементе вручную:
`<ngx-fullscreen-button class="layout-wide" customClass="my-fullscreen">`
сохранит оба.

## Своя иконка

```html
<ngx-fullscreen-button [fullscreen]="video.fullscreen()" [iconTemplate]="myIcon" (toggle)="video.toggleFullscreen()" />

<ng-template #myIcon let-fullscreen="fullscreen">
  <span class="my-icon">{{ fullscreen ? '⤡' : '⤢' }}</span>
</ng-template>
```

В шаблон передаётся контекст:

```ts
interface FullscreenButtonIconContext {
  readonly fullscreen: boolean;
}
```

Пользовательский шаблон рендерится внутри кнопки вместо стандартной SVG-иконки;
размер контейнера и цвета по-прежнему задаются CSS-переменными.

## Доступность

- Рендерится нативный `<button type="button">` — Enter/Space, фокус и семантика
  кнопки работают без дополнительного кода.
- `aria-label` меняется по состоянию через словарь и переопределяется Input `ariaLabel`.
- `aria-pressed` отражает, включён ли полноэкранный режим.
- SVG-иконки помечены `aria-hidden="true"` и `focusable="false"`, чтобы не
  попадать в дерево доступности.
- Видимый `:focus-visible` outline.
- При `prefers-reduced-motion: reduce` переходы отключаются.

## SSR

Компонент не использует `window`, `document`, Fullscreen API и медиа-API;
единственное обращение к DOM — синхронизация классов хоста через `ElementRef`
в `effect()`. Шаблон содержит только привязки и SVG, поэтому компонент безопасно
рендерится на сервере вместе с остальным плеером.

---

[README пакета](../../../../README.md)
