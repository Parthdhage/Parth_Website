import { copyFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
mkdirSync(new URL('public/assets/', root), { recursive: true });
for (const font of ['@fontsource-variable/inter', '@fontsource-variable/space-grotesk', '@fontsource/ibm-plex-mono']) {
  const name = font.split('/')[1];
  copyFileSync(new URL(`node_modules/${font}/LICENSE`, root), new URL(`public/assets/${name}-license.txt`, root));
}
for (const obsolete of ['varcas-team-v1.webp', 'varcas-team.jpg', 'parth-portrait-v1.webp']) rmSync(new URL(`public/assets/${obsolete}`, root), { force: true });
const coreAssets = [
  'print-wear.svg', 'paper-grain.svg', 'favicon.svg', 'parth-portrait-illustrated-v2.webp', 'parth-portrait-illustrated-v2-480.webp',
  'varcas-vehicle-v1.webp', 'varcas-workshop.jpg', 'emotion-model.json', 'gpa-notebook-results.png', 'social-preview.png',
  'Parth_Dhage_Resume.pdf', 'Parth_Dhage_Master_Resume_Credentials.pdf',
];
const previewAssets = readdirSync(new URL('assets/', root)).filter(file => /-preview\.(mp4|webp)$/.test(file));
for (const file of [...coreAssets, ...previewAssets]) {
  copyFileSync(new URL(`assets/${file}`, root), new URL(`public/assets/${file}`, root));
}
for (const id of ['emotion', 'analyst', 'axlemetry']) {
  const directory = 'assets/projects/' + id + '/';
  mkdirSync(new URL('public/' + directory, root), { recursive: true });
  for (const file of readdirSync(new URL(directory, root))) {
    copyFileSync(new URL(directory + file, root), new URL('public/' + directory + file, root));
  }
}
for (const file of ['robots.txt', 'sitemap.xml']) {
  copyFileSync(new URL(file, root), new URL(`public/${file}`, root));
}
console.log(`Prepared static assets in ${fileURLToPath(new URL('public/', root))}`);
