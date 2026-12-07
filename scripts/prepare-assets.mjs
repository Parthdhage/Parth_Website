import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
mkdirSync(new URL('public/assets/', root), { recursive: true });
for (const obsolete of ['varcas-team-v1.webp', 'varcas-team.jpg', 'parth-portrait-v1.webp']) rmSync(new URL(`public/assets/${obsolete}`, root), { force: true });
for (const file of ['print-wear.svg', 'paper-grain.svg', 'favicon.svg', 'Parth_Dhage_Master_Resume_Credentials.pdf', 'parth-portrait-illustrated-v2.webp', 'varcas-vehicle-v1.webp']) {
  copyFileSync(new URL(`assets/${file}`, root), new URL(`public/assets/${file}`, root));
}
for (const file of ['robots.txt', 'sitemap.xml']) {
  copyFileSync(new URL(file, root), new URL(`public/${file}`, root));
}
console.log(`Prepared static assets in ${fileURLToPath(new URL('public/', root))}`);
