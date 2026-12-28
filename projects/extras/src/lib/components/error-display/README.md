# ErrorDisplay

Карточка с сообщением об ошибке плеера и кнопкой повтора. Показывает текст из
словаря вместо технических деталей, но ничего не исправляет: решение о повторе
принимает родитель.

Селектор: `ngx-error-display`.

## Когда использовать

- Показать сообщение, если видео не загрузилось или не запустилось.

## Назначение и границы ответственности

**Что умеет:**

- рендерит карточку только при непустом `error`;
- показывает текст ошибки из словаря по `error.code`;
- рисует кнопку с подписью из словаря и сообщает о клике Output `retry`;
- поддерживает `customClass` и CSS-переменные `--ngx-error-*`.

## Импорт

```ts
import { ErrorDisplayComponent } from '@erridyum/ngx-video-extras';
```

## Использование

```html
<div class="player">
  <video ngxVideo [src]="src" playsinline></video>

  <ngx-error-display [error]="video.error()" (retry)="onRetry()" />
</div>
```

```scss
.player {
  position: relative;
  background: #000;
}
```

```ts
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { ErrorDisplayComponent } from '@erridyum/ngx-video-extras';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, ErrorDisplayComponent],
  templateUrl: './player.component.html',
  styleUrl: './player.component.scss',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';

  protected onRetry(): void {
    // Родитель решает, что значит «повторить»: перезагрузить источник,
    // повторить запрос или просто запустить воспроизведение.
    void this.video.play();
  }
}
```

Состояние ошибки приходит снаружи. Это может быть сигнал `VideoService.error()`
или собственный сигнал приложения — компоненту важен только сам объект
`VideoError`.

## Inputs

| Input         | Тип                  | По умолчанию | Описание                                   |
| ------------- | -------------------- | ------------ | ------------------------------------------ |
| `error`       | `VideoError \| null` | — (required) | Ошибка плеера; `null` — карточки нет в DOM |
| `customClass` | `string`             | `''`         | Дополнительный CSS-класс для хост-элемента |

## Outputs

| Output  | Тип    | Описание                                          |
| ------- | ------ | ------------------------------------------------- |
| `retry` | `void` | Клик по кнопке повтора. Повтор выполняет родитель |

## Поведение

- При `error === null` карточка не рендерится: её нет не только визуально, но и
  в DOM, поэтому она не попадает в дерево доступности. Хост-элемент
  `<ngx-error-display>` остаётся в разметке — его создаёт родитель, — но пустой
  хост не мешает кликам по видео: на `:host` стоит `pointer-events: none`, а на
  карточке — `auto`.
- Текст берётся из словаря `NGX_VIDEO_I18N` по `error.code`. Если кода нет в
  словаре, показывается `errors.unknown`.
- Поле `cause` и технические детали не показываются.
- Кнопка имеет `type="button"` и подпись из словаря
  (`extras.errorDisplay.retry`). Клик только эмитит `retry`.

## Локализация

Текст ошибки и подпись кнопки берутся из общего словаря `NGX_VIDEO_I18N`:
`errors[error.code]` и `extras.errorDisplay.retry`. По умолчанию используется
английский словарь, русский готов в `NGX_VIDEO_I18N_RU`. Подключение и свой язык —
в [README пакета](../../../../README.md#локализация).

`VideoError` не содержит текста: в нём только `code` и `cause`. Компонент сам
сопоставляет код со строкой словаря. Если кода нет в словаре, используется
`errors.unknown`.

## CSS-переменные

Все значения заданы в `:host`, поэтому компонент работает из коробки и
переопределяется без правки исходников.

| Переменная                    | По умолчанию         | Описание                             |
| ----------------------------- | -------------------- | ------------------------------------ |
| `--ngx-error-bg`              | `rgba(0, 0, 0, 0.8)` | Фон карточки                         |
| `--ngx-error-color`           | `#f9fafb`            | Цвет текста                          |
| `--ngx-error-border-radius`   | `0.75rem`            | Скругление карточки                  |
| `--ngx-error-padding`         | `1.25rem`            | Внутренние отступы карточки          |
| `--ngx-error-gap`             | `0.75rem`            | Расстояние между текстом и кнопкой   |
| `--ngx-error-max-width`       | `320px`              | Максимальная ширина карточки         |
| `--ngx-error-button-bg`       | `#ffffff`            | Фон кнопки                           |
| `--ngx-error-button-color`    | `#111827`            | Цвет текста кнопки                   |
| `--ngx-error-button-hover-bg` | `#e5e7eb`            | Фон кнопки при наведении             |
| `--ngx-error-focus-color`     | `#60a5fa`            | Цвет outline при фокусе с клавиатуры |
| `--ngx-error-transition`      | `0.15s ease`         | Переход фона кнопки                  |

## Стилизация

Переопределение на самом компоненте:

```scss
ngx-error-display {
  --ngx-error-bg: rgba(17, 24, 39, 0.92);
  --ngx-error-max-width: 400px;
}
```

Через `customClass` — класс вешается на **хост-элемент**
`<ngx-error-display>`:

```html
<ngx-error-display customClass="my-error" [error]="error()" (retry)="onRetry()" />
```

```scss
/* player.component.scss — обычные scoped-стили, без ::ng-deep */
.my-error {
  --ngx-error-bg: #7f1d1d;
  --ngx-error-color: #fef2f2;
  --ngx-error-border-radius: 16px;
  --ngx-error-button-bg: #fecaca;
  --ngx-error-button-hover-bg: #fca5a5;
  --ngx-error-button-color: #7f1d1d;
  --ngx-error-focus-color: #fca5a5;
}
```

`customClass` не затрагивает классы, заданные на элементе вручную:
`<ngx-error-display class="layout-wide" customClass="my-error">` сохранит оба
класса. Сама карточка и её внутренние классы остаются приватными.

## Доступность

- Карточка помечена `role="alert"`: при появлении в DOM скринридер озвучивает
  сообщение об ошибке.
- Кнопка — нативный `<button type="button">`: Enter/Space, фокус и семантика
  работают без дополнительного кода.
- Видимый `:focus-visible` outline на кнопке.
- При `prefers-reduced-motion: reduce` переход фона отключается.
- В отсутствие ошибки карточки нет в DOM, а пустой хост не перехватывает клики
  и не мешает управлению видео.

## SSR

Компонент не использует `window`, `document` и медиа-API. Единственное
обращение к DOM — синхронизация классов хоста через `ElementRef` в `effect()`;
на сервере Angular предоставляет элемент так же, как в браузере. Шаблон
безопасно рендерится на сервере.

---

[README пакета](../../../../README.md)
