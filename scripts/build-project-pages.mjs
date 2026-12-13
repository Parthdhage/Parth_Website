import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { projectMedia } from '../src/projectMedia.js';
import { caseUrl, sourceAction } from '../src/projectLinks.js';

const projects = JSON.parse(readFileSync(new URL('../src/data.json', import.meta.url))).projects;
const output = new URL('../dist/', import.meta.url);
const original = readFileSync(new URL('index.html', output), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('.vite/manifest.json', output), 'utf8'));
const origin = new URL(original.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;
const href = origin + '/';
const displayFont = manifest['index.html'].assets.find(file => file.includes('space-grotesk-latin'));
const fontPreload = '<link rel="preload" as="font" type="font/woff2" href="/' + displayFont + '" crossorigin>';
const escape = text => text.replace(/[&<>"']/g, letter => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[letter]);
const person = {
  '@type': 'Person',
  '@id': href + '#parth-dhage',
  name: 'Parth Dhage',
  url: href,
  jobTitle: 'Python Developer & Machine Learning Engineer',
  sameAs: ['https://github.com/Parthdhage', 'https://www.linkedin.com/in/parthdhage/'],
};
const withSchema = (html, graph) => html.replace('</head>', () =>
  '  <script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c') + '</script>\n  </head>');

function preload(html, entry, home = false) {
  const asset = manifest[entry].file;
  const hint = '<link rel="modulepreload" href="/' + asset + '" crossorigin>';
  const guarded = '<script>if(new URLSearchParams(location.search).get("view")!=="recruiter"){const hint=document.createElement("link");hint.rel="modulepreload";hint.crossOrigin="anonymous";hint.href="/' + asset + '";document.head.append(hint)}</script>';
  return html.replace(/<script type="module"/, match => fontPreload + '\n    ' + (home ? guarded : hint) + '\n    ' + match);
}

writeFileSync(new URL('index.html', output), withSchema(preload(original, 'src/App.jsx', true), [person]));
mkdirSync(new URL('projects/', output), { recursive: true });

const locations = [href];
for (const project of projects) {
  const canonical = origin + caseUrl(project.id);
  const title = escape(project.title + ' | Parth Dhage');
  const description = escape(project.description);
  const media = projectMedia[project.id];
  const photo = media && !media.src ? '/assets/projects/' + project.id + '/share.png' : '/assets/social-preview.png';
  const image = origin + photo;
  const alt = escape(media && !media.src ? project.title + ' — ' + media.caption : 'Parth Dhage — Software, machine learning and data');
  const source = sourceAction(project);
  const html = original
    .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, (_, prefix) => prefix + description)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, (_, prefix) => prefix + title)
    .replace(/(<(?:meta property="og:url" content|link rel="canonical" href)=")[^"]*/g, (_, prefix) => prefix + canonical)
    .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*/g, (_, prefix) => prefix + image)
    .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g, (_, prefix) => prefix + alt)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, () =>
      '<noscript><style>.portfolio-loading{display:none}</style><main><h1>' + escape(project.title)
      + '</h1><p>' + description + '</p>' + (source ? '<a href="' + escape(source.href) + '" target="_blank" rel="noopener noreferrer">' + escape(source.label) + '</a>' : '')
      + '<p><a href="/#all-projects">All projects</a></p></main></noscript>');
  const work = {
    '@type': 'CreativeWork',
    '@id': canonical + '#project',
    url: canonical,
    name: project.title,
    description: project.description,
    creator: { '@id': person['@id'] },
    image,
  };
  writeFileSync(new URL('projects/' + project.id + '.html', output), withSchema(preload(html, 'src/components/CaseStudy.jsx'), [person, work]));
  locations.push(canonical);
}

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + locations.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')
  + '\n</urlset>\n';
writeFileSync(new URL('sitemap.xml', output), sitemap);
