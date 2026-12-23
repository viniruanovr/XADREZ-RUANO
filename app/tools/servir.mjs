// Abre o jogo pronto (pasta dist) em http://localhost:8800, sem instalar nada além do Node.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, normalize, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../dist', import.meta.url));
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.webmanifest': 'application/manifest+json' };
http.createServer(async (req, res) => {
  try {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const f = normalize(join(raiz, p.endsWith('/') ? p + 'index.html' : p));
    if (!f.startsWith(raiz + sep)) throw 0;
    const d = await readFile(f);
    res.writeHead(200, { 'Content-Type': tipos[extname(f)] || 'application/octet-stream' }).end(d);
  } catch { res.writeHead(404).end(); }
}).listen(8800, '127.0.0.1', () => console.log('Jogo aberto em http://localhost:8800. Feche esta janela para parar.'));
