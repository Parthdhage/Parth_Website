import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { eventProperties } from '../src/analyticsEvents.js';
import { caseUrl, projectActions } from '../src/projectLinks.js';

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
const projects = JSON.parse(readFileSync(new URL('src/data.json', root))).projects;
const origin = 'https://parth-website-tau.vercel.app';

test('all seven case studies publish static titles, canonicals, structured data and share images', () => {
  const home = readFileSync(new URL('dist/index.html', root), 'utf8');
  assert.ok(home.includes('<link rel="canonical" href="' + origin + '/"'));
  const sitemap = readFileSync(new URL('dist/sitemap.xml', root), 'utf8');
  assert.ok(!sitemap.includes('?view=recruiter'));
  assert.equal(projects.length, 7);
  for (const project of projects) {
    const html = readFileSync(new URL('dist/projects/' + project.id + '.html', root), 'utf8');
    const canonical = origin + caseUrl(project.id);
    const social = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(html.includes('<title>' + project.title + ' | Parth Dhage</title>'));
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '"'));
    assert.ok(html.includes('<meta property="og:description" content="'));
    assert.ok(html.includes('<meta name="twitter:image" content="' + social + '"'));
    assert.ok(social.startsWith(origin + '/assets/'));
    const png = readFileSync(new URL('dist' + new URL(social).pathname, root));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
    assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'));
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    const [person, work] = schema['@graph'];
    assert.equal(person['@id'], origin + '/#parth-dhage');
    assert.equal(work.creator['@id'], person['@id']);
    assert.equal(work.name, project.title);
    assert.equal(work.url, canonical);
  }
});

test('project actions link to known destinations with matching labels', () => {
  const routes = new Set(projects.map(project => caseUrl(project.id)));
  for (const project of projects) {
    for (const placement of ['index', 'case', 'featured']) {
      const actions = projectActions(project, placement);
      assert.ok(actions.length > 0, project.id + ' ' + placement);
      for (const { label, href, outbound } of actions) {
        assert.ok(label && href);
        if (href.startsWith('/')) {
          const [route, anchor] = href.split('#');
          assert.ok(routes.has(route));
          if (anchor) assert.ok(['try-it', 'api-example', 'recording'].includes(anchor));
        } else {
          assert.equal(new URL(href).protocol, 'https:');
        }
        if (label === 'GitHub') assert.equal(new URL(href).hostname, 'github.com');
        if (label === 'LinkedIn profile') assert.equal(new URL(href).hostname, 'www.linkedin.com');
        if (outbound === 'live') assert.equal(project.id, 'varcas');
      }
    }
  }
});

test('optional measurement only includes allowed events and properties', () => {
  assert.equal(eventProperties('search_query', { query: 'anything' }), null);
  assert.equal(eventProperties('project_outbound', { projectId: 'emotion', destination: 'https://example.com' }), null);
  assert.deepEqual(eventProperties('demo_complete', { projectId: 'emotion', text: 'sample' }), { projectId: 'emotion' });
  assert.deepEqual(eventProperties('contact_accepted', { email: 'test@example.com' }), {});
  assert.deepEqual(eventProperties('resume_click', { version: 'full', placement: 'preview' }), { version: 'full', placement: 'preview' });
});

test('contact form preserves the direct email fallback and bounded input', () => {
  const source = readFileSync(new URL('src/components/ContactForm.jsx', root), 'utf8');
  assert.ok(source.includes('mailto:'));
  assert.ok(source.includes('maxLength={5000}'));
  assert.ok(source.includes('inFlight.current'));
  assert.ok(source.includes('aria-live="polite"'));
});
