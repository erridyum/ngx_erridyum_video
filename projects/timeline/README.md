# @erridyum/ngx-video-timeline

Таймлайн для плеера `ngx-erridyum-video`: полоса перемотки, превью кадра и метки глав.
Каждый компонент самостоятелен: он не управляет медиа и не знает о `VideoService`;
состояние приходит через Inputs, действия уходят через Outputs.

## Когда использовать

- Добавить полосу перемотки с прогрессом и буфером.
- Показать превью кадра и метки глав.

## Что в пакете

У каждого компонента свой README; на сайте он открывается в разделе `/docs`.

| Компонент                  | Селектор               | За что отвечает                                | Документация                                            |
| -------------------------- | ---------------------- | ---------------------------------------------- | ------------------------------------------------------- |
| `TimelineComponent`        | `ngx-timeline`         | Прогресс, буфер, клик/drag/клавиатура          | [README](src/lib/components/timeline/README.md)         |
| `TimelinePreviewComponent` | `ngx-timeline-preview` | Кадр под курсором через скрытое видео и canvas | [README](src/lib/components/timeline-preview/README.md) |
| `ChapterMarkersComponent`  | `ngx-chapter-markers`  | Метки глав, активная глава                     | [README](src/lib/components/chapter-markers/README.md)  |

## Требования

- Angular 22+
- `@erridyum/ngx-video-core` (peer-зависимость)

## Установка

```sh
npm install @erridyum/ngx-video-timeline
```

## Быстрый старт

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { TimelineComponent } from '@erridyum/ngx-video-timeline';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, TimelineComponent],
  template: `
    <video ngxVideo [src]="src" (click)="video.toggle()"></video>

    <ngx-timeline [currentTime]="video.time()" [duration]="video.duration()" [buffered]="video.buffered()" (seek)="video.seek($event)" />
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

Таймлайн npm start рисует состояние и сообщает о жестах. Перемотку применяет
родитель.

## Полный пример: таймлайн, превью и главы

```html
<div class="player">
  <video ngxVideo [src]="src" playsinline (click)="video.toggle()"></video>

  <div class="player__timeline">
    <div class="player__timeline-track">
      <ngx-timeline [currentTime]="video.time()" [duration]="video.duration()" [buffered]="video.buffered()" [previewTemplate]="preview" (seek)="video.seek($event)" />

      <ngx-chapter-markers [chapters]="chapters" [duration]="video.duration()" [currentTime]="video.time()" (chapterSelect)="video.seek($event.time)" />
    </div>
  </div>
</div>

<ng-template #preview let-time="time">
  <ngx-timeline-preview [time]="time" [src]="src" />
</ng-template>
```

```scss
.player {
  position: relative;
  background: #000;
}

.player__timeline {
  padding: 0 0.75rem 0.5rem;
}

.player__timeline-track {
  position: relative;
}
```

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { ChapterMarkersComponent, TimelineComponent, TimelinePreviewComponent, type ChapterInterface } from '@erridyum/ngx-video-timeline';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, TimelineComponent, TimelinePreviewComponent, ChapterMarkersComponent],
  templateUrl: './player.component.html',
  styleUrl: './player.component.scss',
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';

  readonly chapters: readonly ChapterInterface[] = [
    { id: 'intro', time: 0, title: 'Вступление' },
    { id: 'main', time: 120, title: 'Основная часть' },
    { id: 'finale', time: 300, title: 'Финал' },
  ];
}
```

## Поведение таймлайна

Пока ползунок перетаскивают, двигается только локальный `dragTime`, а `seek`
уходит один раз — при отпускании. `scrubStart` и `scrubEnd` отмечают начало и
конец жеста: по ним родитель может поставить видео на паузу и вернуть
воспроизведение.

## Превью кадров

`TimelinePreviewComponent` создаёт отдельное скрытое `<video>`, перематывает
только его и рисует кадр в canvas. Основной плеер не затрагивается.

- `enabled = false` выключает превью: скрытое видео не создаётся;
- `previewSrc` задаёт отдельный лёгкий источник для превью;
- canvas используется только для показа, поэтому CORS нужен лишь для чтения
  пикселей и кэша data URL;
- если кадр получить не удалось, остаётся заглушка со временем.

Превью работает с прогрессивным видео (MP4/WebM); для HLS/DASH нужен пакет
`sources`.

## Главы

Маркеры — отдельный абсолютный слой над таймлайном. Родительский контейнер
должен быть `position: relative` и совпадать по высоте с таймлайном.

`chapterSelect` отдаёт полный `ChapterInterface`, поэтому родитель сразу
получает `time`, `title` и `id`:

```html
<ngx-chapter-markers [chapters]="chapters" [duration]="video.duration()" [currentTime]="video.time()" (chapterSelect)="video.seek($event.time)" />
```

## Стилизация

У всех компонентов есть CSS-переменные с дефолтами в `:host` и Input
`customClass`, который вешается на хост-элемент. Подробные таблицы — в README
каждого компонента.

```scss
ngx-timeline {
  --ngx-timeline-height: 6px;
  --ngx-timeline-progress-color: #34d399;
  --ngx-timeline-thumb-color: #34d399;
}

ngx-chapter-markers {
  --ngx-timeline-chapter-color: #34d399;
  --ngx-timeline-chapter-active-color: #6ee7b7;
}

ngx-timeline-preview {
  --ngx-timeline-preview-width: 200px;
}
```

## Локализация

Подписи таймлайна, глав и их ARIA-тексты берутся из общего словаря
`NGX_VIDEO_I18N` пакета `core`. По умолчанию используется английский, русский
готов в `NGX_VIDEO_I18N_RU`. Подключение, свой язык и частичные переопределения — на
[странице локализации](../core/src/lib/i18n/README.md).

## Совместимость

Селекторы, Inputs, Outputs и CSS-переменные — публичный контракт.

## Лицензия

MIT

---

Документация ядра: [@erridyum/ngx-video-core](../core/README.md).
