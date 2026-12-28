# CaptureService

Захват кадров, запись фрагментов и GIF из уже играющего `<video>`. Сервис получает
нативный `HTMLVideoElement`, снимает данные через Canvas и `MediaRecorder` и
возвращает `Blob` или объект записи `ClipRecording`.

## Когда использовать

- Нужно снимать кадр, записывать клип или делать GIF программно.
- Нужен захват без готовых кнопок, в собственном интерфейсе.
- Нужно управлять записью: остановить или отменить по своим правилам.

У сервиса нет своего интерфейса. Кнопки «Начать запись» и «Остановить» в демо —
это интерфейс демо-страницы, который вызывает методы сервиса. Готовый компонент с
кнопками, таймером и лимитом — [ClipRecorder](../../components/clip-recorder/README.md).

## Назначение и границы ответственности

**Что умеет:**

- снимает текущий кадр видео в `Blob` через Canvas;
- записывает фрагмент через `MediaRecorder` и возвращает `ClipRecording`;
- собирает GIF собственным энкодером без зависимостей;
- приводит ошибки к `CaptureError` с кодом.

## Импорт

```typescript
import { CaptureService } from '@erridyum/ngx-video-capture';
```

## Использование

```typescript
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';
import { CaptureService } from '@erridyum/ngx-video-capture';

@Component({
  selector: 'app-player',
  imports: [VideoDirective],
  providers: [VideoService],
  template: ` <video #video ngxVideo [src]="src" crossorigin="anonymous" playsinline></video> `,
})
export class PlayerComponent {
  private readonly capture = inject(CaptureService);
  private readonly videoRef = viewChild.required<ElementRef<HTMLVideoElement>>('video');

  readonly src = 'https://example.com/video.mp4';

  protected async takeFrame(): Promise<void> {
    const blob = await this.capture.captureFrame(this.videoRef().nativeElement, {
      type: 'image/jpeg',
      quality: 0.9,
    });

    // Готовый кадр: показ и скачивание — на стороне приложения.
  }
}
```

## API

### captureFrame

Снимает текущий кадр видео в `Blob`.

```typescript
const blob = await capture.captureFrame(video, {
  type: 'image/jpeg',
  quality: 0.9,
  maxWidth: 1280,
  maxHeight: 720,
});
```

| Опция       | По умолчанию | Описание                                            |
| ----------- | ------------ | --------------------------------------------------- |
| `type`      | `image/png`  | `image/png`, `image/jpeg` или `image/webp`          |
| `quality`   | `0.92`       | Качество `0..1`; учитывается только для JPEG и WebP |
| `maxWidth`  | нативная     | Максимальная ширина, px; кадр не увеличивается      |
| `maxHeight` | нативная     | Максимальная высота, px; кадр не увеличивается      |

Кадр рисуется в Canvas с сохранением пропорций; `maxWidth`/`maxHeight` — это
максимум, а не цель. Числовые опции проверяются: действуют значения по
умолчанию и ограничения диапазона из таблицы. Если у видео ещё нет кадра
(`videoWidth` или `videoHeight` равны нулю), промис отклоняется с кодом `no-video`.

### recordClip

Начинает запись фрагмента из текущего состояния видео.

```typescript
const recording = capture.recordClip(video, {
  mimeType: 'video/webm;codecs=vp9,opus',
  videoBitsPerSecond: 2_500_000,
  audioBitsPerSecond: 128_000,
  timeslice: 1000,
});
```

| Опция                | По умолчанию | Описание                                               |
| -------------------- | ------------ | ------------------------------------------------------ |
| `mimeType`           | автоподбор   | Явный MIME; неподдержанный — ошибка `recording-failed` |
| `videoBitsPerSecond` | `2 500 000`  | Битрейт видео                                          |
| `audioBitsPerSecond` | `128 000`    | Битрейт звука                                          |
| `timeslice`          | `1000`       | Интервал отдачи данных, мс; `0` — без `timeslice`      |

Если `mimeType` не задан, выбирается первый поддержанный из
`video/webm;codecs=vp9,opus`, `video/webm;codecs=vp8,opus`, `video/webm`,
`video/mp4` через `MediaRecorder.isTypeSupported`. Итоговый MIME всегда доступен в
`blob.type`.

Запись клипа возвращает объект с сигналом состояния и методами управления:

```typescript
const recording = this.capture.recordClip(video);

recording.state(); // 'recording' | 'stopped' | 'cancelled' | 'error'

const blob = await recording.stop(); // фактический MIME — в blob.type
recording.cancel(); // отмена: ожидающий stop() отклонится с кодом 'aborted'
```

`ClipRecording`:

- `state` — сигнал `'recording' | 'stopped' | 'cancelled' | 'error'`;
- `stop()` — останавливает запись и отдаёт `Blob`; идемпотентен: повторный вызов
  возвращает тот же промис; пустые данные — ошибка `recording-failed`;
- `cancel()` — останавливает `MediaRecorder`, выбрасывает данные и останавливает
  треки `MediaStream`; состояние `cancelled`, ожидающий `stop()` отклоняется с
  кодом `aborted`.

Запись идёт из текущего состояния: если видео на паузе, кадры в клипе могут
повторяться — это ответственность родителя, сервис `play()` не вызывает. Ошибка
`MediaRecorder` переводит запись в состояние `error`, а ожидающий `stop()` — в
отказ с кодом `recording-failed`.

### captureGif

Записывает GIF из текущего состояния видео.

```typescript
const blob = await capture.captureGif(video, {
  fps: 10,
  duration: 2000,
  width: 320,
  loop: true,
});
```

| Опция      | По умолчанию | Описание                                   |
| ---------- | ------------ | ------------------------------------------ |
| `fps`      | `10`         | Частота кадров, от 1 до 30                 |
| `duration` | `3000`       | Длительность, мс, от 100 до 15 000         |
| `width`    | `320`        | Ширина GIF, px, от 16 до 640               |
| `loop`     | `true`       | Зацикливание через Netscape loop extension |

Результат — настоящий `image/gif`, собранный собственным энкодером без
зависимостей: заголовок GIF89a, глобальная палитра 256 цветов 3-3-2, ближайший
цвет для каждого пикселя, LZW с минимальным размером кода 8, Graphic Control
Extension с задержкой `max(2, round(100 / fps))` сотых секунды и Netscape loop
extension при `loop: true`. Высота считается по пропорциям видео.

## Ошибки

Методы отклоняют промис или бросают обычный объект `CaptureError` — так же, как
`core` отдаёт `VideoError`:

```typescript
interface CaptureError {
  readonly code: CaptureErrorCode;
  readonly cause?: unknown;
}
```

| Код                | Когда возникает                                                 |
| ------------------ | --------------------------------------------------------------- |
| `unsupported`      | Нет нужного API или серверный рендеринг                         |
| `no-video`         | У видео ещё нет кадра: метаданные не загружены                  |
| `canvas-failed`    | Canvas не создался, `toBlob` вернул `null` или canvas «грязный» |
| `recording-failed` | Неподдержанный MIME, отказ `captureStream()` или пустая запись  |
| `gif-failed`       | Не удалось закодировать GIF                                     |
| `aborted`          | Запись отменена через `cancel()`                                |

`code` — машинный контракт, `cause` — исходная ошибка (`DOMException`,
`Error`). Готового текста в ошибке нет: интерфейс берёт его по коду из словаря
`NGX_VIDEO_I18N` (`capture.errors`). Логику стройте на `code`; подключение
словаря — в [README пакета](../../../../README.md#локализация).

## CORS и canvas taint

Кадр и GIF читаются из Canvas. Если видео загружено с другого origin без
CORS-заголовков, canvas становится «грязным» и `toBlob`/`getImageData` бросают
`SecurityError` — сервис отдаёт `canvas-failed` с исходной ошибкой в `cause`.
Поэтому у `<video>` нужен `crossorigin="anonymous"`, а сервер видео — заголовок
`Access-Control-Allow-Origin`.

`MediaRecorder` работает с уже полученным потоком: `video.captureStream()` может
отказать для защищённого контента (DRM/EME) — это тоже `recording-failed`.

## Ограничения GIF

- Палитра фиксированная: 256 цветов 3-3-2, без подбора под кадр и без
  дизеринга — плавные градиенты могут выглядеть грубее оригинала.
- Прозрачности нет: все кадры непрозрачные, Graphic Control Extension без
  transparent index.
- Локальных палитр нет: одна глобальная на весь файл.
- Задержка кадра одна на файл и не может быть меньше 2 сотых секунды.
- Размер файла растёт с `width × fps × duration`: 320 px, 10 к/с и 2–3 секунды —
  разумный выбор для превью.

## SSR

Сервис можно внедрять на сервере: на верхнем уровне модуля нет `window`,
`document` и `MediaRecorder`. На сервере методы отклоняются (а `recordClip`
бросает) с кодом `unsupported`; проверка идёт через
`isPlatformBrowser`/`PLATFORM_ID`.

---

[README пакета](../../../../README.md)
