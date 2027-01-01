// Button! entry point.
//
//   node main.ts         copy game/ and screenshots/ into $MAKEFUN_OUTPUT_DIR
//                        (default /output) and write dossier.json there
//   node main.ts serve   serve game/ locally so you can play in a browser
//
// Runs directly under Node 22 (erasable TypeScript, standard library only).

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));

// Caps from the bounty kit: how much dossier text, how many screenshots of
// what size, and how large game/ may be.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function publish(): void {
  const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
  if (output === sep || output === resolve(root)) {
    throw new Error(`refusing to publish into ${output}`);
  }
  for (const name of ['game', 'screenshots']) {
    if (!existsSync(join(root, name))) {
      throw new Error(`${name}/ is missing next to main.ts; nothing to publish`);
    }
  }
  mkdirSync(output, { recursive: true });
  for (const name of ['game', 'screenshots']) {
    const dest = join(output, name);
    rmSync(dest, { recursive: true, force: true }); // no stale files in the entry
    cpSync(join(root, name), dest, { recursive: true });
  }
  const dossier = buildDossier(output, CAPS);
  writeFileSync(join(output, 'dossier.json'), dossier);
  console.log(`Button! published to ${output} (dossier.json: ${dossier.length} bytes)`);
}

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function serve(): void {
  const gameDir = join(root, 'game');
  const port = Number(process.env.PORT || 5173);
  const server = createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const filePath = resolve(join(gameDir, rel));
    if (!filePath.startsWith(gameDir + sep) && filePath !== join(gameDir, 'index.html')) {
      res.writeHead(403, { 'content-type': 'text/plain' });
      res.end('forbidden');
      return;
    }
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      res.end('not found');
      return;
    }
    res.writeHead(200, { 'content-type': CONTENT_TYPES[extname(filePath).toLowerCase()] || 'application/octet-stream' });
    res.end(readFileSync(filePath));
  });
  server.listen(port, () => {
    console.log(`Button! is on the ice at http://localhost:${port}/  (Ctrl+C to stop)`);
  });
}

try {
  if (process.argv[2] === 'serve') serve();
  else publish();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
}
