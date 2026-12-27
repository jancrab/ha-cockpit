import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
const root = resolve('.');
const port = Number(process.env.PORT ?? 4173);
createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname === '/') return response.writeHead(302, { Location: '/demo/index.html' }).end();
    if (!['/demo/index.html', '/demo/preview.js', '/dist/ha-cockpit.js', '/examples/preview.html'].includes(pathname)) {
      return response.writeHead(404).end('Not found');
    }
    const file = resolve(root, '.' + pathname);
    if (!file.startsWith(root + sep)) throw new Error('Invalid path');
    const body = await readFile(file);
    response.setHeader('Content-Type', ({ '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' })[extname(file)] || 'application/octet-stream');
    response.end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log('Demo: http://127.0.0.1:' + port));
