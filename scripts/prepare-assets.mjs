import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
mkdirSync(new URL('public/assets/', root), { recursive: true });
for (const file of ['favicon.svg', 'Parth_Dhage_Master_Resume_Credentials.pdf']) {
  copyFileSync(new URL(`assets/${file}`, root), new URL(`public/assets/${file}`, root));
}
for (const file of ['robots.txt', 'sitemap.xml']) {
  copyFileSync(new URL(file, root), new URL(`public/${file}`, root));
}
console.log(`Prepared static assets in ${fileURLToPath(new URL('public/', root))}`);
