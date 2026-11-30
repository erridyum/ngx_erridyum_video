#!/usr/bin/env node
/**
 * Готовит статику к публикации на GitHub Pages после сборки демо.
 *
 * Angular при наличии серверной точки входа называет SPA-shell
 * `index.csr.html`, а статическому серверу и Pages нужен `index.html`.
 * Скрипт копирует shell под привычным именем; пререндеренные страницы
 * (`en/index.html`, `en/docs/core/index.html`) не трогает.
 *
 * Клиентские маршруты (`/<локаль>/docs/<пакет>/<кирпич>`) живут в каталогах,
 * которые появились ради вложенных пререндеренных API-страниц. Каталог без
 * `index.html` Pages отдаёт 404, а не приложением, поэтому в промежуточные
 * каталоги (только подкаталоги, без файлов) кладём shell — это и есть точка
 * входа Client-маршрута.
 *
 * Дополнительно для Pages, у которого нет rewrite и Jekyll:
 *   - `404.html` — тот же shell со статусом 404: неизвестный путь открывает
 *     приложение, а не заглушку GitHub;
 *   - `.nojekyll` — сайт отдаётся как есть, без обработки Jekyll;
 *   - `sitemap.xml` — пререндеренные адреса с базой и завершающим слэшем;
 *   - `robots.txt` — обход разрешён, `Sitemap:` указывает на карту.
 *
 * Заодно скрипт сверяет артефакт с адресом сайта: `base href`, canonical,
 * hreflang, `og:url` и JSON-LD каждой пререндеренной страницы должны быть с
 * доменом и подпутём. Так расходятся `baseHref` в `project.json`,
 * `SITE_URL`/`SITE_BASE` в `site.constants.ts` и константы скриптов — и это
 * видно на сборке, а не после деплоя.
 */

import {
  access,
  copyFile,
  readFile,
  readdir,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';

import { SITE_BASE, SITE_URL } from './site.constants.mjs';

const browserDir = path.join(process.cwd(), 'dist', 'apps', 'demo', 'browser');
const csrShell = path.join(browserDir, 'index.csr.html');
const shell = path.join(browserDir, 'index.html');
/** База со слэшем: так её пишет Angular в `base href` из `baseHref`. */
const baseHref = `${SITE_BASE}/`;
/** Маркер пререндера: Angular добавляет его в HTML, отрендеренный на сервере. */
const PRERENDER_MARKER = 'ng-server-context="ssg"';

try {
  await access(csrShell);
} catch {
  throw new Error(
    `Не найден ${csrShell}: сначала соберите демо (nx build demo).`,
  );
}

await copyFile(csrShell, shell);
console.log('✔ index.csr.html → index.html (SPA-shell для статики)');

await assertShell();

/** Пререндеренные страницы: путь от корня артефакта и их HTML. */
const pages = [];
let routeDirs = 0;

await fillRouteDirs(browserDir, '');
pages.sort((left, right) => left.relative.localeCompare(right.relative));

console.log(
  `✔ SPA-shell в каталогах клиентских маршрутов: ${routeDirs} (ожидается 38)`,
);
console.log(`✔ Пререндеренных страниц: ${pages.length} (ожидается 54)`);

for (const page of pages) assertSeo(page.relative, page.html);
console.log(
  '✔ canonical, hreflang, Open Graph и JSON-LD — абсолютные, с подпутём и слэшем',
);

await copyFile(shell, path.join(browserDir, '404.html'));
console.log('✔ 404.html — shell со статусом 404 для неизвестных путей');

await writeFile(path.join(browserDir, '.nojekyll'), '');
console.log('✔ .nojekyll — без обработки Jekyll');

await writeFile(path.join(browserDir, 'sitemap.xml'), sitemap());
console.log(`✔ sitemap.xml — ${pages.length} адресов с базой и слэшем`);

await writeFile(path.join(browserDir, 'robots.txt'), robots());
console.log('✔ robots.txt — Sitemap указывает на sitemap.xml');

/**
 * Рекурсивно дополняет промежуточные каталоги маршрутов shell'ом и собирает
 * пререндеренные страницы. Shell узнаётся по маркеру пререндера, поэтому
 * повторный запуск не считает скопированные shell'ы страницами.
 */
async function fillRouteDirs(dir, relative) {
  const entries = await readdir(dir, { withFileTypes: true });
  const hasIndex = entries.some(
    (entry) => entry.isFile() && entry.name === 'index.html',
  );

  if (hasIndex && relative) {
    const html = await readFile(path.join(dir, 'index.html'), 'utf8');
    if (html.includes(PRERENDER_MARKER)) pages.push({ relative, html });
  } else if (!hasIndex && entries.every((entry) => entry.isDirectory())) {
    await copyFile(shell, path.join(dir, 'index.html'));
    routeDirs += 1;
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    await fillRouteDirs(
      path.join(dir, entry.name),
      relative ? `${relative}/${entry.name}` : entry.name,
    );
  }
}

/** Проверяет, что shell собран под подпутём сайта. */
async function assertShell() {
  const html = await readFile(shell, 'utf8');
  const found = /<base href="([^"]*)"/.exec(html)?.[1];

  if (found !== baseHref) {
    throw new Error(
      `base href в shell: "${found}", ожидался "${baseHref}" — сверьте ` +
        'baseHref в apps/demo/project.json и SITE_BASE в tools/site/site.constants.mjs.',
    );
  }
}

/**
 * Проверяет SEO-теги страницы. Они строятся в приложении от `SITE_URL`
 * (`site.constants.ts`), поэтому расхождение констант сразу видно.
 */
function assertSeo(relative, html) {
  const expectedUrl = `${SITE_URL}/${relative}/`;
  const problems = [];
  const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];

  if (canonical !== expectedUrl) {
    problems.push(`canonical "${canonical}", ожидался "${expectedUrl}"`);
  }

  const alternates = collectAlternates(html);
  for (const hreflang of ['en', 'ru', 'x-default']) {
    const href = alternates.get(hreflang);

    if (!href?.startsWith(`${SITE_URL}/`)) {
      problems.push(`hreflang ${hreflang}: "${href}" — не адрес сайта`);
    }
  }

  const ogUrl = /<meta property="og:url" content="([^"]*)"/.exec(html)?.[1];
  if (ogUrl !== expectedUrl) {
    problems.push(`og:url "${ogUrl}", ожидался "${expectedUrl}"`);
  }

  if (!html.includes(`"url":"${expectedUrl}"`)) {
    problems.push('JSON-LD без абсолютного url страницы');
  }

  if (!problems.length) return;

  throw new Error(
    `${relative}/: ${problems.join('; ')}. Сверьте SITE_URL/SITE_BASE в ` +
      'apps/demo/src/app/constants/site.constants.ts и tools/site/site.constants.mjs.',
  );
}

/** Пары `hreflang` → `href` из `<link rel="alternate">`. */
function collectAlternates(html) {
  const values = new Map();
  const pattern = /<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g;
  let match;

  while ((match = pattern.exec(html))) values.set(match[1], match[2]);

  return values;
}

/** Карта сайта: пререндеренные адреса с базой и завершающим слэшем. */
function sitemap() {
  const urls = pages
    .map(
      (page) =>
        `  <url>\n    <loc>${SITE_URL}/${page.relative}/</loc>\n  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** robots.txt: обход разрешён, карта сайта — в корне подпути. */
function robots() {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}
