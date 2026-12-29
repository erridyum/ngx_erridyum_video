# @erridyum/ngx-video-sources

Источники потокового видео для плеера `ngx-erridyum-video`: HLS-манифест в `<video>`
через `hls.js` или нативный HLS, DASH-манифест через `dash.js`. Директива не
управляет интерфейсом и не подменяет `VideoService`: она доставляет поток,
отдаёт уровни качества и ошибки, а состояние плеера остаётся за сервисом.

## Когда использовать

- Подключить HLS- или DASH-поток.
- Получить уровни качества и ошибки и дать выбрать качество.

## Что в пакете

У каждого элемента свой README; на сайте он открывается в разделе `/docs`.

| Элемент                    | Селектор               | За что отвечает                       | Документация                                            |
| -------------------------- | ---------------------- | ------------------------------------- | ------------------------------------------------------- |
| `HlsSourceDirective`       | `ngxHlsSource`         | HLS-поток через hls.js или native HLS | [README](src/lib/directives/hls-source/README.md)       |
| `DashSourceDirective`      | `ngxDashSource`        | DASH-поток через dash.js (MSE-only)   | [README](src/lib/directives/dash-source/README.md)      |
| `QualitySwitcherComponent` | `ngx-quality-switcher` | Выбор качества видео                  | [README](src/lib/components/quality-switcher/README.md) |

## Требования

- Angular 22+
- `@erridyum/ngx-video-core` (peer-зависимость)
- `hls.js` (peer-зависимость; нужен только для `HlsSourceDirective`)
- `dashjs` (peer-зависимость; нужен только для `DashSourceDirective`)

Совместимые диапазоны версий `hls.js` и `dashjs` указаны в `peerDependencies`
пакета.

## Установка

```sh
npm install @erridyum/ngx-video-sources hls.js dashjs
```

## Быстрый старт

```typescript
import { Component, signal } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import type { QualityInterface, VideoError } from '@erridyum/ngx-video-core';
import { HlsSourceDirective } from '@erridyum/ngx-video-sources';

@Component({
  selector: 'app-player',
  imports: [VideoDirective, HlsSourceDirective],
  providers: [VideoService],
  template: ` <video ngxVideo [ngxHlsSource]="src" [level]="level()" (levelsChange)="onLevelsChange($event)" (error)="onError($event)" playsinline></video> `,
})
export class PlayerComponent {
  readonly src = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
  readonly level = signal<string | null>(null);

  protected onLevelsChange(levels: readonly QualityInterface[]): void {
    // Отрисовать выпадающий список качества: value — level.id, автоматический выбор — пустое значение.
  }

  protected onError(error: VideoError | Event): void {
    // `(error)` на <video> ловит и нативное событие: у VideoError есть code.
    if (!('code' in error) || typeof error.code !== 'string') {
      return;
    }

    // error.code — машинный контракт; текст для интерфейса — из словаря NGX_VIDEO_I18N.
  }
}
```

Если в браузере есть MSE, поток ведёт `hls.js` — так доступны уровни качества.
Без MSE (iOS Safari) `hls.js` не загружается: URL выставляется в `video.src`.
Если MSE есть, но `Hls.isSupported() === false`, используется native HLS, если
браузер его поддерживает, иначе эмитится ошибка `source-not-supported`.
В native-режиме уровни качества недоступны.

Для DASH используется `DashSourceDirective` (`[ngxDashSource]`) и `dashjs`:
манифест грузится только через MSE, нативного fallback нет. Уровни, Input `level`
и ошибки устроены так же, как у HLS:

```html
<video ngxVideo [ngxDashSource]="dashSrc" [level]="level()" (levelsChange)="onLevelsChange($event)" (levelChange)="onLevelChange($event)" playsinline></video>
```

## Выбор качества

`QualitySwitcherComponent` — выпадающий список на нативном `<select>`: показывает пункт
автоматического выбора с подписью из словаря и уровни из `levels`, а на выбор
эмитит `id` уровня или `null` для автоматического выбора. Манифесты он не парсит,
состояние не хранит и качество не применяет.

```html
<video ngxVideo [ngxHlsSource]="src" [level]="level()" (levelsChange)="onLevelsChange($event)" (levelChange)="onLevelChange($event)" playsinline></video>

<ngx-quality-switcher [levels]="levels()" [level]="level()" (levelChange)="level.set($event)" />
```

```typescript
readonly levels = signal<readonly QualityInterface[]>([]);
readonly level = signal<string | null>(null);
readonly currentLevel = signal<QualityInterface | null>(null);

protected onLevelsChange(levels: readonly QualityInterface[]): void {
  this.levels.set(levels);

  if (this.level() !== null && !levels.some((item) => item.id === this.level())) {
    this.level.set(null);
  }
}

protected onLevelChange(level: QualityInterface | null): void {
  // `levelChange` директивы отдаёт QualityInterface | null,
  // а `levelChange` компонента — string | null: это разные контракты.
  this.currentLevel.set(level);
}
```

Полная документация — в
[README компонента](src/lib/components/quality-switcher/README.md).

## Локализация

Подписи выпадающего списка качества, названия уровней-заглушек и тексты ошибок
`VideoError` берутся из общего словаря `NGX_VIDEO_I18N` пакета `core`. По
умолчанию используется английский, русский готов в `NGX_VIDEO_I18N_RU`.
Подключение, свой язык и частичные переопределения — на [странице локализации](../core/src/lib/i18n/README.md).

## Совместимость

Селекторы, Inputs, Outputs и формат `QualityInterface` — публичный контракт.
Публичный API `core` пакет не меняет.

## Лицензия

MIT

---

Документация ядра: [@erridyum/ngx-video-core](../core/README.md).
