import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const projects = JSON.parse(readFileSync(new URL('../src/data.json', import.meta.url))).projects;
const output = new URL('../dist/', import.meta.url);
const home = readFileSync(new URL('index.html', output), 'utf8');
const origin = 'https://parth-website-tau.vercel.app';
const escape = text => text.replace(/[&<>"']/g, letter => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[letter]);

mkdirSync(new URL('projects/', output), { recursive: true });
const locations = [`${origin}/`];
for (const project of projects) {
  const canonical = `${origin}/projects/${project.id}`;
  const title = escape(`${project.title} | Parth Dhage`);
  const description = escape(project.description);
  const html = home
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix) => prefix + title)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, prefix) => prefix + description)
    .replace(/(<(?:meta property="og:url" content|link rel="canonical" href)=")[^"]*/g, (_, prefix) => prefix + canonical)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><style>.portfolio-loading{display:none}</style><main><h1>${escape(project.title)}</h1><p>${description}</p><a href="${escape(project.source)}">Project source or experience</a></main></noscript>`);
  writeFileSync(new URL(`projects/${project.id}.html`, output), html);
  locations.push(canonical);
}
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + locations.map(url => `  <url><loc>${url}</loc></url>\n`).join('')
  + '</urlset>\n';
writeFileSync(new URL('sitemap.xml', output), sitemap);
