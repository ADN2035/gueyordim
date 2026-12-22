// Vérifie le site compilé : liens et images internes, restes de WordPress, adresses d'origine.
// Usage : npm run build && npm run verifier
import fs from 'node:fs';
import path from 'node:path';
const D = 'dist', BASE = (process.env.BASE || '').replace(/\/$/, '');
const pages = fs.readdirSync(D, { recursive: true }).filter((f) => f.endsWith('.html'));
let erreurs = 0;
const dire = (p, m) => { erreurs++; console.log(`${p} : ${m}`); };
for (const p of pages) {
  const t = fs.readFileSync(path.join(D, p), 'utf8');
  for (const [, u] of t.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    if (!u.startsWith('/') || u.startsWith('//')) continue;
    if (BASE && !u.startsWith(BASE + '/')) { dire(p, `sans le sous-dossier ${u}`); continue; }
    const [c, ancre] = decodeURI(u.slice(BASE.length)).split('#');
    const f = path.join(D, c.split('?')[0], c.endsWith('/') ? 'index.html' : '');
    if (!fs.existsSync(f)) dire(p, `introuvable ${u}`);
    else if (ancre && !fs.readFileSync(f, 'utf8').includes(`id="${ancre}"`)) dire(p, `ancre absente ${u}`);
  }
  for (const m of t.match(/(?:gueyordimcom\.(?:wordpress|files)|i\d\.wp|gravatar|1drv|mailchi|eepurl)\.[a-z.]+[^"'\s<]*/g) ?? []) dire(p, `reste de l'ancien site ${m}`);
}
for (const a of fs.readFileSync('outils/adresses-origine.txt', 'utf8').split('\n').filter(Boolean)) if (!fs.existsSync(path.join(D, a, 'index.html'))) dire('adresse d’origine', `perdue ${a}`);
console.log(`${pages.length} pages, ${erreurs} problème(s)`);
process.exit(erreurs ? 1 : 0);
