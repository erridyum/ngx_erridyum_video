# @erridyum/ngx-video-core

Основа `ngx-erridyum-video`: сервис и директива для работы с `<video>` в Angular.
Своей разметки и стилей у пакета нет — только состояние видео и управление им.

## Когда использовать

- Следить за состоянием обычного `<video>` в Angular: воспроизведение, время, громкость, буфер и ошибки.
- Управлять им из своего интерфейса: запускать и ставить на паузу, перематывать, менять громкость и скорость.

## Что в пакете

| Сущность                                     | Назначение                                                                                                         | Документация                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| `VideoService`                               | Хранит состояние видео и умеет им управлять: время, громкость, воспроизведение, ошибки. Есть сигналы и Observable. | [README](src/lib/services/video-service/README.md) |
| `VideoDirective` (`[ngxVideo]`)              | Связывает `<video>` в разметке с сервисом. Обычно достаточно повесить директиву на элемент.                        | —                                                  |
| `VideoState`, `VideoError`, `VideoErrorCode` | Типы состояния и ошибок.                                                                                           | —                                                  |
| `QualityInterface`                           | Описание уровня качества для HLS/DASH-потоков; используется пакетом `sources` и выпадающим списком качества.       | —                                                  |
| `formatTime`                                 | Превращает секунды в `мм:сс` или `ч:мм:сс`.                                                                        | —                                                  |
| `NGX_VIDEO_I18N`, `NgxVideoI18n`             | Общий словарь пользовательских строк, его тип и провайдер `provideNgxVideoI18n`.                                   | [Локализация](#локализация)                        |

## Требования

- Angular 22+
- RxJS 7.8+

## Установка

```sh
npm install @erridyum/ngx-video-core
```

## Быстрый старт

```typescript
import { Component, inject } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';

@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  template: `
    <video ngxVideo [src]="src" playsinline (click)="video.toggle()"></video>

    <button type="button" (click)="video.toggle()">
      {{ video.isPlaying() ? 'Пауза' : 'Играть' }}
    </button>

    <span>{{ video.time() }} / {{ video.duration() }}</span>
    <span>state: {{ video.state() }}</span>
  `,
})
export class PlayerComponent {
  readonly video = inject(VideoService);
  readonly src = 'https://example.com/video.mp4';
}
```

Директива сама подключает сервис к `<video>` и слушает его события. Когда компонент исчезает, она отключает сервис и сбрасывает состояние.

Подробная документация сервиса — сигналы, Observable, команды, состояния, ошибки
и SSR — в [README VideoService](src/lib/services/video-service/README.md).

## API

### Директива

Директива вешается на `<video>` (селектор `video[ngxVideo]`, `exportAs: 'ngxVideo'`):

```html
<video ngxVideo [src]="src"></video>
```

Сервис можно достать и через саму директиву:

```html
<video ngxVideo #player="ngxVideo" [src]="src"></video> <button (click)="player.service.toggle()">Play</button>
```

### Типы

```typescript
type VideoState = 'idle' | 'playing' | 'paused' | 'buffering' | 'seeking' | 'ended' | 'error';

type VideoErrorCode = 'aborted' | 'network' | 'decode' | 'source-not-supported' | 'playback-blocked' | 'unknown';

interface VideoError {
  readonly code: VideoErrorCode;
  readonly cause?: unknown;
}

interface QualityInterface {
  readonly id: string;
  readonly label: string;
  readonly width?: number;
  readonly height?: number;
  readonly bitrate?: number;
}
```

`QualityInterface` — общий тип для пакета `sources` (HLS/DASH и выбор качества).
Сам `VideoService` уровни качества не хранит.

### Утилита `formatTime`

```typescript
import { formatTime } from '@erridyum/ngx-video-core';

formatTime(0); // '00:00'
formatTime(7); // '00:07'
formatTime(67); // '01:07'
formatTime(3599); // '59:59'
formatTime(3600); // '1:00:00'
formatTime(3723); // '1:02:03'
formatTime(Number.NaN); // '00:00'
formatTime(-5); // '00:00'
formatTime(null); // '00:00'
```

Поддерживаются конечные неотрицательные числа; остальные значения превращаются
в `'00:00'`, чтобы шаблон никогда не показывал мусор.

## Локализация

Пользовательские строки библиотеки — подписи, ARIA-тексты и сообщения об ошибках —
лежат в типизированном словаре `NgxVideoI18n`. Компоненты получают его через токен
`NGX_VIDEO_I18N`, поэтому текст не зашит в их логику. Кодов языков и списка языков
у библиотеки нет: приложение само выбирает, какой словарь передать. Демо и API
слоя — на [странице локализации](src/lib/i18n/README.md).

### Словарь и API

- `NGX_VIDEO_I18N_EN` — английский словарь, используется по умолчанию.
- `NGX_VIDEO_I18N_RU` — готовый русский словарь.
- `provideNgxVideoI18n(база, переопределения?)` — подключает базовый словарь и
  необязательные частичные переопределения. Оба аргумента могут быть сигналами.
- `NgxVideoI18nOverrides` — тип частичного словаря: можно переопределить только
  нужные строки.
- `mergeVideoI18n(база, переопределения)` — накладывает частичный словарь на
  базовый и возвращает полный.
- `NGX_VIDEO_I18N` — токен для чтения словаря и переключения языка в рантайме.
- `formatVideoI18n(шаблон, значения)` — подставляет значения в шаблоны вида
  `{title}` и `{time}`.

Ключи сгруппированы по пакетам:

- `errors` — сообщения `VideoError` по кодам `VideoErrorCode`;
- `controls` — `bufferingIndicator.loading`, `fullscreenButton.enter`/`exit`,
  `playButton.play`/`pause`, `timeDisplay.of`, `volumeSlider.label`;
- `timeline` — `timeline.label`/`valueText`,
  `chapterMarkers.groupLabel`/`markerLabel`;
- `extras` — `clickToPlayOverlay.label`, `errorDisplay.retry`,
  `speedControl.label`;
- `sources` — `levelFallback`, `qualitySwitcher.auto`/`label`;
- `capture` — `errors` по кодам `CaptureErrorCode`,
  `clipRecorder.groupLabel`/`start`/`stop`/`startAria`/`stopAria`,
  `screenshotButton.capture`/`capturing`.

`timeline.timeline.valueText`, `timeline.chapterMarkers.markerLabel` и
`sources.levelFallback` — шаблоны с плейсхолдерами; их заполняет
`formatVideoI18n`. Inputs компонентов вроде `ariaLabel` переопределяют подпись
конкретного экземпляра поверх словаря.

### Текст ошибки

`VideoError` и `CaptureError` содержат только `code` и `cause`: готового текста в
ошибке нет. Интерфейс получает сообщение по коду из словаря:

```ts
readonly i18n = inject(NGX_VIDEO_I18N);

@if (video.error(); as error) {
  <p role="alert">{{ i18n().errors[error.code] }}</p>
}
```

`ErrorDisplayComponent` из пакета `extras` делает это сам. Для собственного экрана
берите текст из `errors` для `VideoError` и из `capture.errors` для `CaptureError`.

### Готовый язык

Английский словарь используется без настройки. Русский подключается одной строкой:

```ts
import { NGX_VIDEO_I18N_RU, provideNgxVideoI18n } from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [provideNgxVideoI18n(NGX_VIDEO_I18N_RU)],
});
```

### Свой язык

Полный словарь любого языка — это объект `NgxVideoI18n`; его можно передать первым
аргументом `provideNgxVideoI18n`. Для постепенного перевода удобнее взять готовую
базу и переопределить только переведённые ключи:

```ts
import { NGX_VIDEO_I18N_EN, provideNgxVideoI18n } from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [
    provideNgxVideoI18n(NGX_VIDEO_I18N_EN, {
      errors: {
        network: 'Das Video konnte nicht geladen werden.',
      },
      controls: {
        playButton: {
          play: 'Abspielen',
          pause: 'Pause',
        },
      },
    }),
  ],
});
```

Непереведённые ключи останутся английскими. Если нужен самостоятельный полный
словарь для повторного использования, соберите его через
`mergeVideoI18n(NGX_VIDEO_I18N_EN, переопределения)`.

### Частичные переопределения

Второй аргумент `provideNgxVideoI18n` — глубокий partial: можно изменить одну строку,
не перечисляя остальные ключи и даже остальные сообщения в той же группе.

```ts
import { NGX_VIDEO_I18N_EN, provideNgxVideoI18n } from '@erridyum/ngx-video-core';

bootstrapApplication(AppComponent, {
  providers: [
    provideNgxVideoI18n(NGX_VIDEO_I18N_EN, {
      errors: {
        network: 'The video server is unavailable.',
      },
    }),
  ],
});
```

Так работают все ключи словаря: сообщения ошибок, подписи, ARIA-тексты и шаблоны.
Если переопределение зависит от локали, передайте сигналы базового словаря и
переопределений — компоненты обновятся при их изменении.

### Переключение языка в рантайме

Язык выбирает приложение: библиотека только получает словарь. Если локаль хранится
в сигнале, соберите `computed` по таблице локалей и передайте его в
`provideNgxVideoI18n`. При изменении сигнала компоненты обновятся без перезагрузки.

```ts
import { computed, signal } from '@angular/core';
import { NGX_VIDEO_I18N_EN, NGX_VIDEO_I18N_RU, provideNgxVideoI18n, type NgxVideoI18n } from '@erridyum/ngx-video-core';

// Соответствие локалей приложения и словарей библиотеки.
const LIBRARY_I18N: Record<'en' | 'ru', NgxVideoI18n> = {
  en: NGX_VIDEO_I18N_EN,
  ru: NGX_VIDEO_I18N_RU,
};

// locale — сигнал текущей локали приложения.
const locale = signal<'en' | 'ru'>('en');
const i18n = computed(() => LIBRARY_I18N[locale()]);

bootstrapApplication(AppComponent, {
  providers: [provideNgxVideoI18n(i18n)],
});
```

Если локаль приходит из DI-сервиса, такой же `computed` можно вернуть из фабрики
провайдера `NGX_VIDEO_I18N` — так выбирает словарь демо сайта. Добавление языка в
приложение сводится к его словарю и записи в таблице локалей; библиотека не
ограничивает их количество.

## Совместимость

Имена сигналов, Observable, методов и полей типов — публичный контракт.

## Лицензия

MIT
