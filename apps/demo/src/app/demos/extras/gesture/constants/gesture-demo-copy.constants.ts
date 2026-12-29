import type { Locale } from '../../../../i18n/types/locale.type';

interface GestureDemoExampleCopy {
  readonly title: string;
  readonly text: string;
}

interface GestureDemoCodeCopy {
  readonly basic: string;
  readonly handlers: string;
  readonly settings: string;
}

interface GestureDemoTableRowCopy {
  readonly gesture: string;
  readonly offset: string;
}

interface GestureDemoGesturesTableCopy {
  readonly title: string;
  readonly gestureColumn: string;
  readonly outputColumn: string;
  readonly offsetColumn: string;
  readonly seek: GestureDemoTableRowCopy;
  readonly brightness: GestureDemoTableRowCopy;
  readonly volume: GestureDemoTableRowCopy;
}

/** Тексты демо Gesture; подписи с разметкой хранятся как HTML. */
export interface GestureDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly brightnessZone: string;
  readonly volumeZone: string;
  readonly gesturesToggle: string;
  readonly on: string;
  readonly off: string;
  readonly secondsShort: string;
  readonly note: string;
  readonly gesturesTable: GestureDemoGesturesTableCopy;
  readonly examples: {
    readonly basic: GestureDemoExampleCopy;
    readonly handlers: GestureDemoExampleCopy;
    readonly settings: GestureDemoExampleCopy;
  };
  readonly code: GestureDemoCodeCopy;
}

export const GESTURE_DEMO_COPY: Readonly<Record<Locale, GestureDemoCopy>> = {
  ru: {
    useCases: [
      'Добавить свайпы на сенсорных экранах: влево/вправо — перемотка, вверх/вниз — громкость или яркость.',
    ],
    hint: 'Потяните по плееру мышью или пальцем: горизонтально — перемотка, а вертикально в левой половине — яркость, в правой — громкость. Pointer Events работают и на десктопе, поэтому демо можно проверить обычной мышью.',
    brightnessZone: 'яркость',
    volumeZone: 'громкость',
    gesturesToggle: 'Жесты',
    on: 'вкл',
    off: 'выкл',
    secondsShort: 'с',
    note: 'Жест начинается на контейнере, поэтому у него есть <code>touch-action: none</code>. Директива не эмитит во время движения: один жест — один Output на отпускании. Яркость — локальное состояние демо, директива отдаёт только смещение. На интерактивных элементах внутри контейнера — кнопках, ссылках, полях ввода — жест не перехватывается.',
    gesturesTable: {
      title: 'Жесты и Outputs',
      gestureColumn: 'Жест',
      outputColumn: 'Output',
      offsetColumn: 'Смещение',
      seek: {
        gesture: '← / →',
        offset: 'до ±30 с, пропорционально ширине',
      },
      brightness: {
        gesture: '↑ / ↓ в левой половине',
        offset: 'до ±0.5, пропорционально высоте',
      },
      volume: {
        gesture: '↑ / ↓ в правой половине',
        offset: 'до ±0.5, пропорционально высоте',
      },
    },
    examples: {
      basic: {
        title: 'Базовая разметка',
        text: 'Директива ставится на контейнер плеера. Для touch контейнер получает <code>touch-action: none</code>, иначе браузер заберёт вертикальный жест под прокрутку страницы. Outputs применяет родитель.',
      },
      handlers: {
        title: 'Обработчики через VideoService',
        text: 'Смещения передаются в <code>seekBy()</code> и <code>setVolume()</code>. Яркость — состояние приложения: демо хранит её в сигнале и ограничивает диапазоном <code>0.2…1</code>.',
      },
      settings: {
        title: 'Шаги, порог и enabled',
        text: '<code>seekStep</code>, <code>volumeStep</code> и <code>brightnessStep</code> задают величину шага, <code>threshold</code> — минимальную длину свайпа, а <code>enabled</code> полностью выключает обработку. Шаги принимают положительные конечные числа, остальные заменяются значениями по умолчанию.',
      },
    },
    code: {
      basic: `<!-- player.component.html -->
<div
  class="player"
  ngxGesture
  [enabled]="gesturesEnabled()"
  (seek)="onSeek($event)"
  (volumeChange)="onVolumeChange($event)"
  (brightnessChange)="onBrightnessChange($event)"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>

/* player.component.scss */
.player {
  /* Для touch: иначе браузер заберёт жест под скролл. */
  touch-action: none;
}`,

      handlers: `// player.component.ts
readonly video = inject(VideoService);
readonly brightness = signal(1);

protected onSeek(delta: number): void {
  this.video.seekBy(delta);
}

protected onVolumeChange(delta: number): void {
  this.video.setVolume(this.video.volume() + delta);
}

protected onBrightnessChange(delta: number): void {
  const next = Math.min(1, Math.max(0.2, this.brightness() + delta));
  this.brightness.set(next);
}`,

      settings: `// player.component.ts
readonly gesturesEnabled = signal(true);

<!-- player.component.html -->
<div
  ngxGesture
  [enabled]="gesturesEnabled()"
  [seekStep]="30"
  [volumeStep]="0.5"
  [brightnessStep]="0.5"
  [threshold]="12"
  (seek)="onSeek($event)"
  (volumeChange)="onVolumeChange($event)"
  (brightnessChange)="onBrightnessChange($event)"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>`,
    },
  },
  en: {
    useCases: [
      'Add swipe gestures on touch screens: left and right seek, up and down change volume or brightness.',
    ],
    hint: 'Drag across the player with a mouse or a finger: a horizontal drag seeks, while a vertical drag in the left half adjusts brightness and in the right half adjusts volume. Pointer Events work on desktop too, so you can try the demo with an ordinary mouse.',
    brightnessZone: 'brightness',
    volumeZone: 'volume',
    gesturesToggle: 'Gestures',
    on: 'on',
    off: 'off',
    secondsShort: 's',
    note: 'The gesture starts on the container, so it has <code>touch-action: none</code>. The directive emits nothing while the pointer moves: one gesture yields one Output on release. Brightness is local demo state; the directive only reports the offset. Gestures on interactive elements inside the container — buttons, links, and input fields — are not intercepted.',
    gesturesTable: {
      title: 'Gestures and Outputs',
      gestureColumn: 'Gesture',
      outputColumn: 'Output',
      offsetColumn: 'Offset',
      seek: {
        gesture: '← / →',
        offset: 'up to ±30 s, proportional to width',
      },
      brightness: {
        gesture: '↑ / ↓ in the left half',
        offset: 'up to ±0.5, proportional to height',
      },
      volume: {
        gesture: '↑ / ↓ in the right half',
        offset: 'up to ±0.5, proportional to height',
      },
    },
    examples: {
      basic: {
        title: 'Basic markup',
        text: 'The directive is placed on the player container. For touch, the container gets <code>touch-action: none</code>; otherwise the browser claims the vertical gesture for page scrolling. The parent applies the Outputs.',
      },
      handlers: {
        title: 'Handlers via VideoService',
        text: 'Deltas are passed to <code>seekBy()</code> and <code>setVolume()</code>. Brightness is application state: the demo keeps it in a signal and clamps it to <code>0.2…1</code>.',
      },
      settings: {
        title: 'Steps, threshold, and enabled',
        text: '<code>seekStep</code>, <code>volumeStep</code>, and <code>brightnessStep</code> set the step size, <code>threshold</code> sets the minimum swipe length, and <code>enabled</code> disables handling completely. Steps accept positive finite numbers; other values fall back to the defaults.',
      },
    },
    code: {
      basic: `<!-- player.component.html -->
<div
  class="player"
  ngxGesture
  [enabled]="gesturesEnabled()"
  (seek)="onSeek($event)"
  (volumeChange)="onVolumeChange($event)"
  (brightnessChange)="onBrightnessChange($event)"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>

/* player.component.scss */
.player {
  /* For touch: without this the browser takes the vertical gesture for scrolling. */
  touch-action: none;
}`,

      handlers: `// player.component.ts
readonly video = inject(VideoService);
readonly brightness = signal(1);

protected onSeek(delta: number): void {
  this.video.seekBy(delta);
}

protected onVolumeChange(delta: number): void {
  this.video.setVolume(this.video.volume() + delta);
}

protected onBrightnessChange(delta: number): void {
  const next = Math.min(1, Math.max(0.2, this.brightness() + delta));
  this.brightness.set(next);
}`,

      settings: `// player.component.ts
readonly gesturesEnabled = signal(true);

<!-- player.component.html -->
<div
  ngxGesture
  [enabled]="gesturesEnabled()"
  [seekStep]="30"
  [volumeStep]="0.5"
  [brightnessStep]="0.5"
  [threshold]="12"
  (seek)="onSeek($event)"
  (volumeChange)="onVolumeChange($event)"
  (brightnessChange)="onBrightnessChange($event)"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>`,
    },
  },
};
