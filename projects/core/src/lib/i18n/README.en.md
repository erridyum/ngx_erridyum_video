# Localization

The `i18n` layer of `core` is the shared dictionary of user-facing strings for every
package: labels, ARIA text, and error messages. Components receive it through the
`NGX_VIDEO_I18N` token; `VideoError` and `CaptureError` store only `code` and
`cause`.

## API

- `NgxVideoI18n` — full dictionary type: `errors`, `controls`, `timeline`, `extras`,
  `sources`, and `capture`.
- `NgxVideoI18nOverrides` — deep partial dictionary type for overrides.
- `NGX_VIDEO_I18N_EN` — English dictionary, used by default.
- `NGX_VIDEO_I18N_RU` — ready Russian dictionary.
- `NGX_VIDEO_I18N` — token that holds a dictionary signal.
- `provideNgxVideoI18n(base, overrides?)` — provides a base dictionary and optional
  partial overrides; both arguments can be signals.
- `mergeVideoI18n(base, overrides)` — merges overrides over a base dictionary and
  returns a full dictionary.
- `formatVideoI18n(template, values)` — fills placeholders such as `{title}`.

`VideoError` and `CaptureError` contain no ready-made text: the UI gets the message
from `errors[error.code]` or `capture.errors[error.code]`.

## More

Setup, custom languages, partial overrides, signals, and runtime language switching
are covered in the [core package README](../../../README.md#localization). The
dictionary-switching demo is on the Example tab.
