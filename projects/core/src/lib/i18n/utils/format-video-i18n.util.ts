/**
 * Подставляет значения в шаблон строки словаря.
 *
 * Плейсхолдеры имеют вид `{name}`. Неизвестные плейсхолдеры остаются без
 * изменений, чтобы не превращать опечатку в пустую строку.
 */
export function formatVideoI18n(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}
