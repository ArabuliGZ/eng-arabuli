import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const host = '127.0.0.1';
const port = 4781;
const files = new Map([
  ['/', ['index.html', 'text/html']],
  ['/book.svg', ['book.svg', 'image/svg+xml']],
  ['/style.css', ['style.css', 'text/css']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/grammar.js', ['grammar.js', 'text/javascript']],
]);

export async function start(listenPort = port) {
  const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'self'; connect-src 'none'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
    const send = (status, type = 'text/plain', value = '') => {
      res.writeHead(status, { 'Content-Type': type + '; charset=utf-8' });
      res.end(value);
    };
    const address = host + ':' + server.address().port;
    if (req.headers.host !== address || (req.headers.origin && req.headers.origin !== 'http://' + address)) return send(403);
    if (!files.has(req.url)) return send(404);
    if (req.method !== 'GET') return send(405);
    try {
      const [name, type] = files.get(req.url);
      send(200, type, await readFile(new URL('./web/' + name, import.meta.url)));
    } catch (error) {
      console.error(error.message);
      send(500);
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(listenPort, host, resolve);
  });
  return server;
}

if (import.meta.main) {
  const url = 'http://' + host + ':' + port + '/';
  const open = process.argv.includes('--open');
  try {
    await start();
    console.log('English Grammar · ' + url);
    console.log('Ctrl+C — остановить сервер');
  } catch (error) {
    const alreadyRunning = error.code === 'EADDRINUSE' && open &&
      await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(2000)})
        .then(response => response.text()).then(html => html.includes('English Grammar')).catch(() => false);
    if (!alreadyRunning) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
  if (open && !process.exitCode) execFile(join(process.env.SystemRoot, 'explorer.exe'), [url]);
}
