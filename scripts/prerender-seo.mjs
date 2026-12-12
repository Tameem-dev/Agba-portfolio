/*
 * Runs after `vite build`. For every route it writes dist/<route>/index.html
 * with that page's own title, description, canonical URL, social tags and
 * JSON-LD baked in — so Google, WhatsApp, LinkedIn and X see the right preview
 * without running JavaScript. It also writes sitemap.xml and robots.txt.
 *
 * No browser or extra dependencies: it reads the same data the app renders.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { seoFor, allPaths, SITE_URL, SITE_NAME, OG_IMAGE } from '../src/data/seo.js';
import { profile, projects, blogPosts, experience, skillCategories, services } from '../src/data/content.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function head(s) {
  const url = `${SITE_URL}${s.path === '/' ? '/' : s.path}`;
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${s.type}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(`${profile.name} — Software Engineer, co-founder and CTO of Teqvara`)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(s.title)}" />`,
    `<meta name="twitter:description" content="${esc(s.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json" id="ld-json">${JSON.stringify(s.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const link = (href, text) => `<a href="${href}">${esc(text)}</a>`;

// Plain, semantic text of each page — the same words the app renders.
function body(path) {
  const p = projects.find((x) => path === `/work/${x.id}`);
  if (p) {
    return `<main><h1>${esc(p.name)}</h1><p>${esc(p.tag)}</p><p>${esc(p.description)}</p>
${p.approach ? `<p>${esc(p.approach)}</p>` : ''}${p.problem ? `<p>${esc(p.problem)}</p>` : ''}
${p.features?.length ? `<h2>Features</h2>${list(p.features.map(esc))}` : ''}
${p.stack?.length ? `<h2>Built with</h2><p>${esc(p.stack.join(', '))}</p>` : ''}
${p.liveDemo ? `<p>${link(p.liveDemo, 'Visit the live site')}</p>` : ''}
<p>${link('/', `${profile.name} — Software Engineer`)}</p></main>`;
  }
  const b = blogPosts.find((x) => path === `/blog/${x.slug}`);
  if (b) {
    return `<main><article><h1>${esc(b.title)}</h1><p>${esc(b.category)} · ${esc(b.date)} · by ${esc(profile.name)}</p>
${b.body.map((para) => `<p>${esc(para)}</p>`).join('')}</article><p>${link('/blog', 'More engineering write-ups')}</p></main>`;
  }
  if (path === '/blog') {
    return `<main><h1>Engineering write-ups</h1>${list(blogPosts.map((x) => `${link(`/blog/${x.slug}`, x.title)} — ${esc(x.excerpt)}`))}</main>`;
  }
  if (path === '/playground') {
    return '<main><h1>Engineering playground</h1><p>JavaScript runtime, API client, sorting algorithm visualizer, regex lab, JSON and JWT tools, and an HTML, CSS and JavaScript sandbox — all running in the browser.</p></main>';
  }
  if (path === '/github') {
    return `<main><h1>GitHub activity</h1><p>Repositories and activity for ${esc(profile.name)}.</p></main>`;
  }
  return `<main>
<h1>${esc(profile.name)} (${esc(profile.alias)}) — Software Engineer in Lagos, Nigeria</h1>
<p>${esc(profile.tagline)}</p>
<h2>About</h2><p>${esc(profile.bio)}</p>
<p>Co-founder, Co-CEO and CTO of ${link('https://teqvara.com', 'Teqvara')}, a tech education and solutions company.</p>
<h2>Selected work</h2>${list(projects.map((x) => `${link(`/work/${x.id}`, x.name)} — ${esc(x.description)}`))}
<h2>Experience</h2>${list(experience.map((x) => `${esc(x.role)}, ${esc(x.company)} (${esc(x.period)}) — ${esc(x.summary)}`))}
<h2>Skills</h2>${list(skillCategories.map((c) => `${esc(c.category)}: ${esc(c.skills.join(', '))}`))}
<h2>Services</h2>${list(services.map((s) => `${esc(s.title)} — ${esc(s.text)}`))}
<h2>Contact</h2><p>WhatsApp ${link(`https://wa.me/${profile.whatsapp}`, profile.phoneDisplay)} · Email ${link(`mailto:${profile.email}`, profile.email)}</p>
</main>`;
}

const paths = allPaths();
for (const path of paths) {
  const s = seoFor(path);
  const html = template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, head(s))
    .replace('<!--seo:body-->', `<div class="seo-static">${body(path)}</div>`);
  const out = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

const today = new Date().toISOString().slice(0, 10);
const priority = (p) => (p === '/' ? '1.0' : p.startsWith('/work/') ? '0.8' : p.startsWith('/blog/') ? '0.6' : '0.5');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map((p) => {
    const post = blogPosts.find((b) => p === `/blog/${b.slug}`);
    return `  <url><loc>${SITE_URL}${p === '/' ? '/' : p}</loc><lastmod>${post ? post.date : today}</lastmod><priority>${priority(p)}</priority></url>`;
  })
  .join('\n')}
</urlset>
`,
);

writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`SEO: pre-rendered ${paths.length} pages, wrote sitemap.xml and robots.txt`);
