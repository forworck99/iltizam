// البناء: يجمع src/ في app.js مع تقسيم الكود، ويحدّث رقم إصدار الـ Service Worker تلقائيًا
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';

rmSync('chunks', { recursive: true, force: true });
const r = await build({
  entryPoints: { app: 'src/main.js' },
  bundle: true, minify: true, splitting: true, format: 'esm', target: 'es2020',
  outdir: '.', chunkNames: 'chunks/[name]-[hash]', loader: { '.rules': 'text' },
  metafile: true, legalComments: 'none',
});

const files = ['app.js', ...readdirSync('chunks').map((f) => 'chunks/' + f)];
const hash = createHash('sha256');
for (const f of [...files, 'styles.css'].sort()) hash.update(readFileSync(f));
hash.update(readFileSync('index.html', 'utf8').replace(/\?v=[0-9a-f]+/g, ''));
const v = hash.digest('hex').slice(0, 10);

let sw = readFileSync('sw.js', 'utf8');
sw = sw.replace(/const VERSION = '[^']*';/, `const VERSION = '${v}';`);
sw = sw.replace(/const SHELL = \[[^\]]*\];/, `const SHELL = ${JSON.stringify(['./', 'index.html', 'styles.css', 'firebase-config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', ...files])};`);
writeFileSync('sw.js', sw);

let html = readFileSync('index.html', 'utf8');
html = html.replace(/app\.js(\?v=[^"]*)?"/, `app.js?v=${v}"`).replace(/styles\.css(\?v=[^"]*)?"/, `styles.css?v=${v}"`);
writeFileSync('index.html', html);

const kb = (n) => (n / 1024).toFixed(0) + 'KB';
for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f.padEnd(40), kb(o.bytes));
console.log('version', v);
