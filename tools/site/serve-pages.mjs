#!/usr/bin/env node
/**
 * Локальный сервер под подпутём GitHub Pages.
 *
 * Эмулирует то, что важно проверить до деплоя, без зависимостей и без Vite:
 *   - сайт живёт под `/ngx_erridyum_video/`, а не в корне домена;
 *   - каталог без завершающего слэша получает 301 на `/.../` — как на Pages;
 *   - каталог отдаётся через `index.html`, файл — как есть (`docs-content/*.json`
 *     с `application/json`);
 *   - неизвестный путь — `404.html` со статусом 404: Pages не умеет rewrite и
 *     отдаёт эту страницу на любой ненайденный адрес.
 *
 * `nx serve` для этой проверки не годится: это dev-сервер с HMR, а проверять
 * нужно артефакт `dist/apps/demo/browser` после `prepare-static`.
 *
 * Запуск: `npx nx run demo:serve-pages --port=4300` — цель сначала собирает
 * демо и готовит статику.
 */

import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE_BASE } from './site.constants.mjs';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
);
const SITE_DIR = path.join(ROOT, 'dist', 'apps', 'demo', 'browser');
/** База со слэшем: префикс всех адресов сайта. */
const BASE = `${SITE_BASE}/`;
const NOT_FOUND_PATH = path.join(SITE_DIR, '404.html');

const MIME_TYPES = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.map', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.gif', 'image/gif'],
  ['.webp', 'image/webp'],
  ['.ico', 'image/x-icon'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.xml', 'application/xml; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json'],
  ['.mp4', 'video/mp4'],
]);

const { port, host } = parseArgs(process.argv.slice(2));
const notFoundPage = await readNotFoundPage();

const server = createServer((request, response) => {
  response.on('finish', () => {
    console.log(`${request.method} ${request.url} → ${response.statusCode}`);
  });

  handle(request, response).catch((error) => {
    console.error(`✖ ${request.method} ${request.url}: ${error.message}`);
    if (response.headersSent) {
      response.destroy();
      return;
    }

    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('500 Internal Server Error');
  });
});

server.on('error', (error) => {
  const hint =
    error.code === 'EADDRINUSE'
      ? ' — порт занят, укажите другой: --port=4301'
      : '';
  console.error(`\n✖ Не удалось запустить сервер: ${error.message}${hint}`);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`\n✔ Сайт под подпутём: http://localhost:${port}${BASE}`);
  console.log(`  Каталог: ${path.relative(ROOT, SITE_DIR)}`);
  console.log('  Ctrl+C — остановить.\n');
});

/** Обрабатывает один запрос: префикс, каталоги, файлы и 404. */
async function handle(request, response) {
  const method = request.method ?? 'GET';

  if (method !== 'GET' && method !== 'HEAD') {
    sendText(response, 405, 'Method Not Allowed');
    return;
  }

  const { pathname, search } = parseUrl(request.url ?? '/');

  if (pathname === SITE_BASE) {
    redirect(response, `${BASE}${search}`);
    return;
  }

  // Корень домена на Pages — другая страница; локально ведём сразу в подпуть.
  if (pathname === '/') {
    redirect(response, BASE, 302);
    return;
  }

  if (!pathname.startsWith(BASE)) {
    sendNotFound(request, response);
    return;
  }

  const target = resolveTarget(pathname);
  if (!target) {
    sendNotFound(request, response);
    return;
  }

  const info = await statOrNull(target);

  if (!info) {
    sendNotFound(request, response);
    return;
  }

  if (info.isDirectory()) {
    if (!pathname.endsWith('/')) {
      redirect(response, `${pathname}/${search}`);
      return;
    }

    const indexInfo = await statOrNull(path.join(target, 'index.html'));
    if (!indexInfo?.isFile()) {
      sendNotFound(request, response);
      return;
    }

    await sendFile(
      request,
      response,
      path.join(target, 'index.html'),
      indexInfo,
    );
    return;
  }

  await sendFile(request, response, target, info);
}

/**
 * Переводит URL в путь внутри артефакта сборки. Каталог без слэша и файлы
 * обрабатывает вызывающий код; `null` — путь выходит за пределы сайта.
 */
function resolveTarget(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  const target = path.resolve(SITE_DIR, `.${decoded.slice(SITE_BASE.length)}`);
  const inside = path.relative(SITE_DIR, target);

  return inside.startsWith('..') || path.isAbsolute(inside) ? null : target;
}

function parseUrl(rawUrl) {
  try {
    const url = new URL(rawUrl, 'http://localhost');

    return { pathname: url.pathname, search: url.search };
  } catch {
    return { pathname: '/', search: '' };
  }
}

/** Отдаёт файл; `HEAD` повторяет заголовки без тела — так работает `curl -I`. */
async function sendFile(request, response, filePath, info) {
  response.writeHead(200, {
    'Content-Type': mimeType(filePath),
    'Content-Length': String(info.size),
    'Cache-Control': 'no-store',
  });

  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on('error', () => response.destroy());
  stream.pipe(response);
}

function sendNotFound(request, response) {
  response.writeHead(404, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': String(notFoundPage.length),
    'Cache-Control': 'no-store',
  });

  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  response.end(notFoundPage);
}

function sendText(response, status, text) {
  response.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': String(Buffer.byteLength(text)),
  });
  response.end(text);
}

function redirect(response, location, status = 301) {
  response.writeHead(status, { Location: location, 'Content-Length': '0' });
  response.end();
}

function mimeType(filePath) {
  return (
    MIME_TYPES.get(path.extname(filePath).toLowerCase()) ??
    'application/octet-stream'
  );
}

async function statOrNull(filePath) {
  try {
    return await stat(filePath);
  } catch {
    return null;
  }
}

async function readNotFoundPage() {
  try {
    return await readFile(NOT_FOUND_PATH);
  } catch {
    throw new Error(
      `Не найден ${NOT_FOUND_PATH}: сначала выполните nx run demo:prepare-static.`,
    );
  }
}

/**
 * Разбирает `--port`/`-p` и `--host` (в том числе `--flag=value`): Nx
 * пробрасывает аргументы цели в команду.
 */
function parseArgs(args) {
  const options = { port: 4300, host: '127.0.0.1' };

  for (let index = 0; index < args.length; index += 1) {
    const [flag, inlineValue] = splitFlag(args[index]);
    const value = inlineValue ?? args[index + 1];

    if (flag === '--port' || flag === '-p') {
      const port = Number(value);
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error(`Некорректный порт: ${value}`);
      }
      options.port = port;
    } else if (flag === '--host') {
      if (!value) throw new Error('Не задан --host');
      options.host = value;
    } else {
      throw new Error(`Неизвестный аргумент: ${args[index]}`);
    }

    if (inlineValue === undefined) index += 1;
  }

  return options;
}

function splitFlag(argument) {
  const equals = argument.indexOf('=');

  return equals === -1
    ? [argument, undefined]
    : [argument.slice(0, equals), argument.slice(equals + 1)];
}
