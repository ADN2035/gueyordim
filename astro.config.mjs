// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

// Les liens du site s'écrivent depuis la racine (/blog/, /livre/…), comme sur
// l'ancien site. Tant que le site vit dans un sous-dossier de GitHub Pages, la
// compilation ajoute ce dossier partout : BASE=/gueyordim npm run build.
// Avec le domaine gueyordim.com, on compile sans BASE.
const BASE = (process.env.BASE || '').replace(/\/$/, '');
const SITE = process.env.SITE || 'https://gueyordim.com';

const sousDossier = {
  name: 'sous-dossier',
  hooks: {
    /** @param {{ dir: URL }} p */
    'astro:build:done': ({ dir }) => {
      if (!BASE) return;
      const racine = fileURLToPath(dir);
      for (const f of fs.readdirSync(racine, { recursive: true })) {
        const p = path.join(racine, String(f));
        if (p.endsWith('.html')) {
          const t = fs.readFileSync(p, 'utf8');
          fs.writeFileSync(p, t.replace(/\b(href|src)=(["'])\/(?!\/)/g, `$1=$2${BASE}/`).replace(/url=\/(?!\/)/g, `url=${BASE}/`));
        } else if (p.endsWith('.css')) {
          const t = fs.readFileSync(p, 'utf8');
          fs.writeFileSync(p, t.replace(/url\((["']?)\/(?!\/)/g, `url($1${BASE}/`));
        }
      }
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [sousDossier],
  redirects: { '/feuille-de-budget/': '/wp-content/uploads/2021/09/feuille-de-budget.png' },
});
