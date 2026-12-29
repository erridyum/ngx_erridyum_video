import type { Locale } from '../../../../i18n/types/locale.type';

interface KeyboardShortcutsDemoExampleCopy {
  readonly title: string;
  readonly text: string;
}

interface KeyboardShortcutsDemoCodeCopy {
  readonly basic: string;
  readonly handlers: string;
  readonly settings: string;
}

interface KeyboardShortcutsDemoTableCopy {
  readonly title: string;
  readonly keyColumn: string;
  readonly actionColumn: string;
  readonly outputColumn: string;
  readonly playPause: string;
  readonly forwardBy: string;
  readonly backBy: string;
  readonly louderBy: string;
  readonly quieterBy: string;
  readonly fullscreen: string;
  readonly mute: string;
}

/** Тексты демо KeyboardShortcuts; подписи с разметкой хранятся как HTML. */
export interface KeyboardShortcutsDemoCopy {
  readonly useCases: readonly string[];
  readonly hint: string;
  readonly shortcutsToggle: string;
  readonly stepLabel: string;
  readonly stepLarge: string;
  readonly stepNormal: string;
  readonly on: string;
  readonly off: string;
  readonly yes: string;
  readonly no: string;
  readonly secondsShort: string;
  readonly note: string;
  readonly shortcutsTable: KeyboardShortcutsDemoTableCopy;
  readonly examples: {
    readonly basic: KeyboardShortcutsDemoExampleCopy;
    readonly handlers: KeyboardShortcutsDemoExampleCopy;
    readonly settings: KeyboardShortcutsDemoExampleCopy;
  };
  readonly code: KeyboardShortcutsDemoCodeCopy;
}

export const KEYBOARD_SHORTCUTS_DEMO_COPY: Readonly<
  Record<Locale, KeyboardShortcutsDemoCopy>
> = {
  ru: {
    useCases: [
      'Управлять плеером с клавиатуры: пробел — play/pause, стрелки — перемотка и громкость, F — полный экран, M — звук.',
    ],
    hint: 'Кликните по плееру или нажмите <kbd>Tab</kbd>, затем используйте клавиши. <kbd>Space</kbd> переключает воспроизведение, стрелки — перемотку и громкость, <kbd>F</kbd> — полноэкранный режим, <kbd>M</kbd> — звук.',
    shortcutsToggle: 'Клавиши',
    stepLabel: 'Шаг',
    stepLarge: 'большой',
    stepNormal: 'обычный',
    on: 'вкл',
    off: 'выкл',
    yes: 'да',
    no: 'нет',
    secondsShort: 'с',
    note: 'Фокус в <code>&lt;select&gt;</code> скорости не перехватывается: стрелки меняют скорость, а не громкость. Также игнорируются <code>input</code>, <code>textarea</code>, <code>button</code>, <code>a</code> и <code>contenteditable</code>. В полноэкранном режиме демо возвращает фокус на видео — иначе F не закрыла бы режим; это забота потребителя, а не директивы.',
    shortcutsTable: {
      title: 'Горячие клавиши',
      keyColumn: 'Клавиша',
      actionColumn: 'Действие',
      outputColumn: 'Output',
      playPause: 'Воспроизведение / пауза',
      forwardBy: 'Вперёд на',
      backBy: 'Назад на',
      louderBy: 'Громче на',
      quieterBy: 'Тише на',
      fullscreen: 'Полноэкранный режим',
      mute: 'Переключить звук',
    },
    examples: {
      basic: {
        title: 'Базовая разметка',
        text: 'Директива ставится на контейнер плеера. <code>tabindex="0"</code> делает его фокусируемым, а <code>preventDefault()</code> для распознанных клавиш не даёт <kbd>Space</kbd> и стрелкам прокручивать страницу.',
      },
      handlers: {
        title: 'Обработчики через VideoService',
        text: 'Директива только эмитит Outputs. Перемотку и громкость применяет родитель: смещения передаются в <code>seekBy()</code> и <code>setVolume()</code>.',
      },
      settings: {
        title: 'Шаги и enabled',
        text: '<code>seekStep</code> и <code>volumeStep</code> задают величину шага, а <code>enabled</code> полностью выключает обработку клавиш и снимает <code>aria-keyshortcuts</code> с контейнера.',
      },
    },
    code: {
      basic: `<!-- player.component.html -->
<div
  class="player"
  ngxKeyboardShortcuts
  tabindex="0"
  (togglePlay)="video.toggle()"
  (seekBy)="video.seekBy($event)"
  (volumeChange)="onVolumeChange($event)"
  (toggleMute)="video.toggleMute()"
  (toggleFullscreen)="video.toggleFullscreen()"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}

.player:focus-visible {
  outline: 2px solid #34d399;
  outline-offset: 2px;
}`,

      handlers: `// player.component.ts
readonly video = inject(VideoService);

protected onSeekBy(delta: number): void {
  this.video.seekBy(delta);
}

protected onVolumeChange(delta: number): void {
  this.video.setVolume(this.video.volume() + delta);
}`,

      settings: `// player.component.ts
readonly shortcutsEnabled = signal(true);
readonly largeSteps = signal(false);
readonly seekStep = computed(() => (this.largeSteps() ? 15 : 5));
readonly volumeStep = computed(() => (this.largeSteps() ? 0.25 : 0.1));

<!-- player.component.html -->
<div
  ngxKeyboardShortcuts
  tabindex="0"
  [enabled]="shortcutsEnabled()"
  [seekStep]="seekStep()"
  [volumeStep]="volumeStep()"
  (togglePlay)="video.toggle()"
  (seekBy)="onSeekBy($event)"
  (volumeChange)="onVolumeChange($event)"
  (toggleMute)="video.toggleMute()"
  (toggleFullscreen)="video.toggleFullscreen()"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>`,
    },
  },
  en: {
    useCases: [
      'Control the player from the keyboard: Space for play/pause, arrows for seeking and volume, F for fullscreen, and M for mute.',
    ],
    hint: 'Click the player or press <kbd>Tab</kbd>, then use the keys. <kbd>Space</kbd> toggles playback, the arrow keys seek and adjust volume, <kbd>F</kbd> toggles fullscreen, and <kbd>M</kbd> toggles mute.',
    shortcutsToggle: 'Keys',
    stepLabel: 'Step',
    stepLarge: 'large',
    stepNormal: 'normal',
    on: 'on',
    off: 'off',
    yes: 'yes',
    no: 'no',
    secondsShort: 's',
    note: "Focus inside the speed <code>&lt;select&gt;</code> is not intercepted: the arrows change the speed, not the volume. The same elements are ignored: <code>input</code>, <code>textarea</code>, <code>button</code>, <code>a</code>, and <code>contenteditable</code>. In fullscreen mode, the demo returns focus to the video — otherwise F would not exit the mode; that is the consumer's job, not the directive's.",
    shortcutsTable: {
      title: 'Keyboard shortcuts',
      keyColumn: 'Key',
      actionColumn: 'Action',
      outputColumn: 'Output',
      playPause: 'Play / pause',
      forwardBy: 'Forward by',
      backBy: 'Back by',
      louderBy: 'Louder by',
      quieterBy: 'Quieter by',
      fullscreen: 'Fullscreen',
      mute: 'Mute',
    },
    examples: {
      basic: {
        title: 'Basic markup',
        text: 'The directive is placed on the player container. <code>tabindex="0"</code> makes it focusable, and <code>preventDefault()</code> for recognized keys keeps <kbd>Space</kbd> and the arrows from scrolling the page.',
      },
      handlers: {
        title: 'Handlers via VideoService',
        text: 'The directive only emits Outputs. The parent applies seeking and volume: deltas are passed to <code>seekBy()</code> and <code>setVolume()</code>.',
      },
      settings: {
        title: 'Steps and enabled',
        text: '<code>seekStep</code> and <code>volumeStep</code> set the step size, and <code>enabled</code> completely disables key handling and removes <code>aria-keyshortcuts</code> from the container.',
      },
    },
    code: {
      basic: `<!-- player.component.html -->
<div
  class="player"
  ngxKeyboardShortcuts
  tabindex="0"
  (togglePlay)="video.toggle()"
  (seekBy)="video.seekBy($event)"
  (volumeChange)="onVolumeChange($event)"
  (toggleMute)="video.toggleMute()"
  (toggleFullscreen)="video.toggleFullscreen()"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>

/* player.component.scss */
.player {
  position: relative;
  background: #000;
}

.player:focus-visible {
  outline: 2px solid #34d399;
  outline-offset: 2px;
}`,

      handlers: `// player.component.ts
readonly video = inject(VideoService);

protected onSeekBy(delta: number): void {
  this.video.seekBy(delta);
}

protected onVolumeChange(delta: number): void {
  this.video.setVolume(this.video.volume() + delta);
}`,

      settings: `// player.component.ts
readonly shortcutsEnabled = signal(true);
readonly largeSteps = signal(false);
readonly seekStep = computed(() => (this.largeSteps() ? 15 : 5));
readonly volumeStep = computed(() => (this.largeSteps() ? 0.25 : 0.1));

<!-- player.component.html -->
<div
  ngxKeyboardShortcuts
  tabindex="0"
  [enabled]="shortcutsEnabled()"
  [seekStep]="seekStep()"
  [volumeStep]="volumeStep()"
  (togglePlay)="video.toggle()"
  (seekBy)="onSeekBy($event)"
  (volumeChange)="onVolumeChange($event)"
  (toggleMute)="video.toggleMute()"
  (toggleFullscreen)="video.toggleFullscreen()"
>
  <video ngxVideo [src]="src" playsinline></video>
</div>`,
    },
  },
};
