# @erridyum/ngx-video-controls

Готовые контролы для плеера `ngx-erridyum-video`. Каждый компонент самостоятелен:
состояние приходит через Inputs, действия уходят через Outputs, а внешний вид
настраивается CSS-переменными и `customClass`; часть компонентов поддерживает
`ng-template`.

Пакет **не управляет** медиа-элементом и **не знает** о `VideoService`: связывание
делает родительский компонент. Поэтому один и тот же контрол работает и с `core`,
и с любым собственным состоянием.

## Когда использовать

- Добавить в плеер готовые кнопки, громкость, время, индикатор загрузки и полноэкранный режим.
- Оформить их под свой проект.

## Что в пакете

У каждого компонента свой README; на сайте он открывается в разделе `/docs`.

| Компонент                     | Селектор                  | За что отвечает                                          | Документация                                               |
| ----------------------------- | ------------------------- | -------------------------------------------------------- | ---------------------------------------------------------- |
| `PlayButtonComponent`         | `ngx-play-button`         | Кнопка Play/Pause, иконка по состоянию                   | [README](src/lib/components/play-button/README.md)         |
| `VolumeSliderComponent`       | `ngx-volume-slider`       | Ползунок громкости `0…1`                                 | [README](src/lib/components/volume-slider/README.md)       |
| `TimeDisplayComponent`        | `ngx-time-display`        | Текущее время и длительность через `formatTime`          | [README](src/lib/components/time-display/README.md)        |
| `FullscreenButtonComponent`   | `ngx-fullscreen-button`   | Кнопка входа/выхода из fullscreen                        | [README](src/lib/components/fullscreen-button/README.md)   |
| `BufferingIndicatorComponent` | `ngx-buffering-indicator` | Спиннер по состоянию `buffering`, задержка и свой шаблон | [README](src/lib/components/buffering-indicator/README.md) |

## Требования

- Angular 22+
- `@erridyum/ngx-video-core` (peer-зависимость)

## Установка

```sh
npm install @erridyum/ngx-video-controls
```

## Быстрый старт

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { PlayButtonComponent } from '@erridyum/ngx-video-controls';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, PlayButtonComponent],
  template: `
    <video ngxVideo [src]="src"></video>
    <ngx-play-button [state]="video.state()" (toggle)="video.toggle()" />
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

Кнопка только показывает состояние и сообщает о клике. Что именно делать — решает
родитель: в примере выше он вызывает `video.toggle()`.

## Сборка плеера из контролов

Из готовых контролов можно собрать плеер целиком. Плееру нужен свой
`VideoService`: добавьте `providers: [VideoService]` в компонент плеера.

Пример такой сборки: разметка, компонент и основные стили.

```html
<div #player class="player" [class.player--show-controls]="!video.isPlaying()">
  <video class="player__video" ngxVideo [src]="src" preload="metadata" playsinline (click)="video.toggle()"></video>

  @if (showCenterPlay()) {
  <ngx-play-button customClass="player__center-play" [state]="video.state()" (toggle)="video.toggle()" />
  }

  <div class="player__buffering">
    <ngx-buffering-indicator [state]="video.state()" [delay]="200" />
  </div>

  <div class="player__bar">
    <ngx-play-button customClass="player__control" [state]="video.state()" (toggle)="video.toggle()" />

    <button type="button" class="player__mute" [attr.aria-label]="muteLabel()" [attr.aria-pressed]="video.muted()" (click)="video.toggleMute()">
      <!-- иконка mute / звука -->
    </button>

    <ngx-volume-slider customClass="player__volume" [volume]="video.volume()" (volumeChange)="video.setVolume($event)" />

    <ngx-time-display customClass="player__time" [currentTime]="video.time()" [duration]="video.duration()" />

    <span class="player__spacer"></span>

    <ngx-fullscreen-button customClass="player__control" [fullscreen]="isFullscreen()" (toggle)="toggleFullscreen()" />
  </div>
</div>
```

```typescript
import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent } from 'rxjs';

import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { BufferingIndicatorComponent, FullscreenButtonComponent, PlayButtonComponent, TimeDisplayComponent, VolumeSliderComponent } from '@erridyum/ngx-video-controls';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, PlayButtonComponent, VolumeSliderComponent, TimeDisplayComponent, FullscreenButtonComponent, BufferingIndicatorComponent],
  providers: [VideoService],
  templateUrl: './player.component.html',
  styleUrl: './player.component.scss',
})
export class PlayerComponent {
  readonly video = inject(VideoService);

  private readonly player = viewChild.required<ElementRef<HTMLElement>>('player');

  readonly isFullscreen = signal(false);

  readonly showCenterPlay = computed(() => {
    const state = this.video.state();
    return state === 'idle' || state === 'paused' || state === 'ended' || state === 'error';
  });

  readonly muteLabel = computed(() => (this.video.muted() ? 'Включить звук' : 'Выключить звук'));

  constructor() {
    fromEvent(document, 'fullscreenchange')
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.syncFullscreen());
  }

  async toggleFullscreen(): Promise<void> {
    const element = this.player().nativeElement;

    try {
      if (document.fullscreenElement === element) {
        await document.exitFullscreen();
      } else {
        await element.requestFullscreen();
      }
    } catch {
      // Браузер может отказать — состояние останется прежним.
    }
  }

  private syncFullscreen(): void {
    this.isFullscreen.set(document.fullscreenElement === this.player().nativeElement);
  }
}
```

```scss
.player {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 0.75rem;
  background: #000;
}

.player__video {
  width: 100%;
  height: 100%;
  object-fit: contain;
  cursor: pointer;
}

.player__center-play {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);
}

.player__buffering {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  pointer-events: none;
}

.player__bar {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1.5rem 0.75rem 0.75rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.85));
  opacity: 0;
  transition: opacity 0.2s ease;
}

.player__spacer {
  flex: 1;
}

.player:hover .player__bar,
.player:focus-within .player__bar,
.player--show-controls .player__bar {
  opacity: 1;
}

.player:fullscreen {
  width: 100vw;
  height: 100vh;
  border-radius: 0;
  aspect-ratio: auto;
}
```

### Полный экран для всего плеера, а не только для видео

`VideoService.toggleFullscreen()` открывает на весь экран сам `<video>`. Панель
управления при этом остаётся снаружи и в полноэкранном режиме не видна. Если
контролы должны оставаться на экране, открывайте на весь экран весь блок
`.player`, а не только видео:

- состояние полноэкранного режима храните в локальном сигнале плеера;
- обновляйте его в обработчике `fullscreenchange`: проверяйте, равен ли
  `document.fullscreenElement` вашему блоку `.player`;
- в кнопку передавайте этот сигнал, а не `video.fullscreen()`.

Пакет `core` для этого трогать не нужно: всё решается в компоненте плеера.

## Несколько плееров на странице

По умолчанию `VideoService` один на всё приложение (`providedIn: 'root'`). Для
одного плеера этого достаточно. Если плееров несколько, добавьте
`providers: [VideoService]` в компонент каждого: директива внутри его шаблона
получит свой экземпляр, и состояние плееров не перепутается.

## Утилиты

Помимо компонентов, пакет экспортирует утилиту `clamp`. Она используется внутри
`VolumeSliderComponent` и доступна в вашем коде.

### `clamp`

```typescript
clamp(value: number, min: number, max: number): number;
```

`clamp` ограничивает число диапазоном `min…max`. Для `NaN`, `Infinity` и
`-Infinity` возвращается `min` — так `NaN` не попадёт в стили, атрибуты и
вычисления.

## Стилизация

У компонентов две точки кастомизации, и они дополняют друг друга:

- **CSS-переменные на элементе** — общая тема для всех экземпляров:
  `ngx-play-button { --ngx-play-size: 64px; }`.
- **`customClass`** — точечная стилизация конкретного экземпляра и его
  хост-элемента: раскладка, рамка, отступы, повышение специфичности.

Если одна и та же переменная задана в обоих местах, сработает более специфичный
правило: `.my-button` переопределит `ngx-play-button`, а остальные переменные с
элемента продолжат действовать. Это обычный каскад CSS, конфликта нет.
`border`/`padding` из `customClass` применяются к хосту, а не к внутренней
разметке компонента.

Подробные таблицы переменных и примеры — в README каждого компонента.

## Локализация

Подписи и ARIA-тексты контролов берутся из общего словаря `NGX_VIDEO_I18N`
пакета `core`. По умолчанию используется английский, русский готов в
`NGX_VIDEO_I18N_RU`. Подключение, свой язык и частичные переопределения — на
[странице локализации](../core/src/lib/i18n/README.md).

## Совместимость

Имена Inputs и Outputs, селекторы и CSS-переменные — часть публичного API
пакета.

## Лицензия

MIT

---

Сервис и директива для работы с `<video>` — в пакете
[@erridyum/ngx-video-core](../core/README.md).
