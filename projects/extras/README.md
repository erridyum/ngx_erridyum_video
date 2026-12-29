# @erridyum/ngx-video-extras

Дополнительные возможности для плеера `ngx-erridyum-video`: оверлей первого запуска,
ошибки, скорость, клавиатура, жесты и субтитры. Каждый элемент самостоятелен: он не
управляет медиа и не знает о `VideoService` — состояние приходит через Inputs,
действия уходят через Outputs.

## Когда использовать

- Добавить оверлей первого запуска и показ ошибок.
- Дать пользователю выбор скорости, клавиатуру, жесты или субтитры WebVTT.

## Что в пакете

У каждого элемента свой README; на сайте он открывается в разделе `/docs`.

| Элемент                       | Селектор                    | За что отвечает                             | Документация                                                 |
| ----------------------------- | --------------------------- | ------------------------------------------- | ------------------------------------------------------------ |
| `ClickToPlayOverlayComponent` | `ngx-click-to-play-overlay` | Оверлей с кнопкой Play для запуска по жесту | [README](src/lib/components/click-to-play-overlay/README.md) |
| `ErrorDisplayComponent`       | `ngx-error-display`         | Сообщение об ошибке и кнопка повтора        | [README](src/lib/components/error-display/README.md)         |
| `SpeedControlComponent`       | `ngx-speed-control`         | Выбор скорости воспроизведения              | [README](src/lib/components/speed-control/README.md)         |
| `KeyboardShortcutsDirective`  | `ngxKeyboardShortcuts`      | Управление плеером с клавиатуры             | [README](src/lib/directives/keyboard-shortcuts/README.md)    |
| `GestureDirective`            | `ngxGesture`                | Свайпы: перемотка, громкость, яркость       | [README](src/lib/directives/gesture/README.md)               |
| `SubtitleRendererComponent`   | `ngx-subtitle-renderer`     | Рендер WebVTT-субтитров                     | [README](src/lib/components/subtitle-renderer/README.md)     |

## Требования

- Angular 22+
- `@erridyum/ngx-video-core` (peer-зависимость)

## Установка

```sh
npm install @erridyum/ngx-video-extras
```

## Быстрый старт

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { ClickToPlayOverlayComponent } from '@erridyum/ngx-video-extras';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, ClickToPlayOverlayComponent],
  template: `
    <div class="player">
      <video ngxVideo [src]="src" playsinline (click)="video.pause()"></video>

      <ngx-click-to-play-overlay [state]="video.state()" (play)="video.play()" />
    </div>
  `,
  styles: `
    .player {
      position: relative;
      background: #000;
    }
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

Оверлей существует в DOM только в состояниях `idle` и `paused`. Клик по нему
эмитит `play`, а воспроизведение запускает родитель.

## Стилизация

У компонентов есть CSS-переменные с дефолтами в `:host` и Input `customClass`,
который вешается на хост-элемент. Оформление переопределяется обычными
scoped-стилями компонента — без `::ng-deep`. Директивы `GestureDirective` и
`KeyboardShortcutsDirective` не рендерят разметку и не имеют `customClass` и
CSS-переменных.

```scss
ngx-click-to-play-overlay {
  --ngx-overlay-size: 96px;
  --ngx-overlay-bg: #059669;
  --ngx-overlay-hover-bg: #047857;
}
```

```html
<ngx-click-to-play-overlay customClass="my-overlay" [state]="video.state()" (play)="video.play()" />
```

Подробные таблицы переменных — в README компонентов, у которых они есть.

## Локализация

Подписи компонентов, ARIA-тексты и сообщения об ошибках берутся из общего словаря
`NGX_VIDEO_I18N` пакета `core`. По умолчанию используется английский, русский
готов в `NGX_VIDEO_I18N_RU`. Подключение, свой язык и частичные переопределения — на
[странице локализации](../core/src/lib/i18n/README.md).

## Совместимость

Селекторы, Inputs, Outputs и CSS-переменные — публичный контракт.

## Лицензия

MIT

---

Документация ядра: [@erridyum/ngx-video-core](../core/README.md).
