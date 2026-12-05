// Avisa a los buscadores que usan IndexNow (Bing, Yandex, Seznam, Naver) de las páginas del sitio.
// Se ejecuta después de publicar: lee el sitemap compilado (dist/) y envía todas las direcciones.
// La clave es pública por diseño: el archivo public/<clave>.txt demuestra que el sitio es nuestro.
// Uso: node tools/indexnow.mjs [dist] [--simular]
import fs from 'node:fs';
import path from 'node:path';

const raiz = process.argv.find((a, i) => i >= 2 && !a.startsWith('--')) ?? 'dist';
const simular = process.argv.includes('--simular');
const host = 'consensuslab.cl';

const claves = fs.readdirSync('public').filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (claves.length !== 1) throw new Error(`Se esperaba un archivo de clave IndexNow en public/, hay ${claves.length}`);
const key = claves[0].replace('.txt', '');
if (fs.readFileSync(path.join('public', claves[0]), 'utf8').trim() !== key) throw new Error('El contenido del archivo de clave no coincide con su nombre');

const sitemap = fs.readFileSync(path.join(raiz, 'sitemap-0.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => new URL(u).host === host);
console.log(`${urlList.length} direcciones del sitemap`);
if (simular) process.exit(0);

const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow respondió ${r.status}`);
// 200 y 202 son éxito (202: clave aún en validación). No se detiene la publicación si falla.
if (![200, 202].includes(r.status)) console.warn(await r.text());
