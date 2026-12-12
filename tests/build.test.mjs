import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
test('both advertised resume PDFs are published by the real build', () => {
  for (const name of ['Parth_Dhage_Resume.pdf', 'Parth_Dhage_Master_Resume_Credentials.pdf']) {
    const published = new URL(`dist/assets/${name}`, root);
    assert.equal(existsSync(published), true, 'Run npm run build first: ' + name);
    const bytes = readFileSync(published);
    assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
    assert.deepEqual(bytes, readFileSync(new URL(`assets/${name}`, root)));
  }
});
test('every listed case study has a built page with matching canonical metadata', () => {
  const projects = JSON.parse(readFileSync(new URL('src/data.json', root))).projects;
  for (const project of projects) {
    const html = readFileSync(new URL(`dist/projects/${project.id}.html`, root), 'utf8');
    assert.ok(html.includes(`<title>${project.title} | Parth Dhage</title>`));
    assert.ok(html.includes(`https://parth-website-tau.vercel.app/projects/${project.id}`));
  }
});
