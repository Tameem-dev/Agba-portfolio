/*
 * Single source of truth for search and social metadata.
 * Used in the browser (src/components/Seo.jsx) and at build time
 * (scripts/prerender-seo.mjs), so what Google, WhatsApp and LinkedIn
 * read is always the same as what visitors see.
 */
import { profile, projects, blogPosts, skillCategories, socials, githubUsername } from './content.js';

export const SITE_URL = 'https://agba-portfolio.vercel.app';
export const SITE_NAME = 'Agba Dev';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const LINKEDIN = 'https://www.linkedin.com/in/tameem-opadijo-9059ba3a5';

const allSkills = skillCategories.flatMap((c) => c.skills);

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: profile.name,
  alternateName: profile.alias,
  jobTitle: 'Software Engineer',
  description: `${profile.name} (${profile.alias}) is a software engineer in Lagos, Nigeria and the co-founder, Co-CEO and CTO of Teqvara.`,
  url: SITE_URL,
  image: OG_IMAGE,
  email: `mailto:${profile.email}`,
  telephone: `+${profile.whatsapp}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
  worksFor: {
    '@type': 'Organization',
    name: 'Teqvara',
    url: 'https://teqvara.com',
    founder: { '@id': `${SITE_URL}/#person` },
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Software Engineer',
    occupationLocation: { '@type': 'City', name: 'Lagos' },
    skills: allSkills.join(', '),
  },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Lagos State University' },
  knowsAbout: allSkills,
  sameAs: [`https://github.com/${githubUsername}`, LINKEDIN, 'https://teqvara.com'],
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: `${SITE_NAME} — ${profile.name}`,
  author: { '@id': `${SITE_URL}/#person` },
  inLanguage: 'en',
};

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': [person, website, ...nodes] });

const HOME_TITLE = `${profile.name} (${profile.alias}) — Software Engineer in Lagos, Nigeria`;
const HOME_DESC = `${profile.name}, also known as ${profile.alias}, is a full-stack software engineer in Lagos, Nigeria and the co-founder, Co-CEO and CTO of Teqvara. React, Next.js, TypeScript, Node.js, Express, MongoDB, PostgreSQL and AI integration.`;

const clip = (s, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

/** Metadata for any path on the site. Unknown paths fall back to the home page. */
export function seoFor(pathname = '/') {
  const path = pathname.replace(/\/+$/, '') || '/';

  const project = path.match(/^\/work\/([^/]+)$/);
  if (project) {
    const p = projects.find((x) => x.id === project[1]);
    if (p) {
      const [kind, ...rest] = p.tag.split(' · ');
      const label = [kind, ...rest.map((r) => r.toLowerCase())].join(' ');
      const title = `${p.name} case study — ${label} | ${profile.name}`;
      const description = clip(`${p.description} Built by ${profile.name} (${profile.alias}), software engineer in Lagos.`);
      return {
        path,
        title,
        description,
        type: 'article',
        jsonLd: graph({
          '@type': 'CreativeWork',
          name: p.name,
          headline: title,
          description: p.description,
          url: `${SITE_URL}${path}`,
          creator: { '@id': `${SITE_URL}/#person` },
          ...(p.liveDemo ? { sameAs: p.liveDemo } : {}),
          ...(p.stack?.length ? { keywords: p.stack.join(', ') } : {}),
        }),
      };
    }
  }

  const post = path.match(/^\/blog\/([^/]+)$/);
  if (post) {
    const b = blogPosts.find((x) => x.slug === post[1]);
    if (b) {
      return {
        path,
        title: `${b.title} | ${profile.name}`,
        description: clip(b.excerpt),
        type: 'article',
        jsonLd: graph({
          '@type': 'BlogPosting',
          headline: b.title,
          description: b.excerpt,
          datePublished: b.date,
          articleSection: b.category,
          url: `${SITE_URL}${path}`,
          author: { '@id': `${SITE_URL}/#person` },
          image: OG_IMAGE,
        }),
      };
    }
  }

  if (path === '/blog') {
    return {
      path,
      title: `Engineering write-ups | ${profile.name}`,
      description: `Technical notes by ${profile.name} (${profile.alias}) on frontend architecture, systems design and debugging.`,
      type: 'website',
      jsonLd: graph({ '@type': 'Blog', name: 'Engineering write-ups', url: `${SITE_URL}/blog`, author: { '@id': `${SITE_URL}/#person` } }),
    };
  }

  if (path === '/playground') {
    return {
      path,
      title: `Engineering playground | ${profile.name}`,
      description: 'An in-browser engineering playground: JavaScript runtime, API client, sorting algorithm visualizer, regex lab, JSON and JWT tools, and an HTML/CSS/JS sandbox.',
      type: 'website',
      jsonLd: graph({ '@type': 'WebApplication', name: 'Engineering playground', url: `${SITE_URL}/playground`, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', creator: { '@id': `${SITE_URL}/#person` } }),
    };
  }

  if (path === '/github') {
    return {
      path,
      title: `GitHub activity | ${profile.name}`,
      description: `Live GitHub repositories and activity for ${profile.name} (${githubUsername}).`,
      type: 'website',
      jsonLd: graph(),
    };
  }

  return {
    path: '/',
    title: HOME_TITLE,
    description: clip(HOME_DESC, 165),
    type: 'profile',
    jsonLd: graph({
      '@type': 'ProfilePage',
      url: SITE_URL,
      name: HOME_TITLE,
      mainEntity: { '@id': `${SITE_URL}/#person` },
      dateModified: new Date().toISOString().slice(0, 10),
    }),
  };
}

/** Every indexable path, for the sitemap and prerendering. */
export function allPaths() {
  return [
    '/',
    ...projects.map((p) => `/work/${p.id}`),
    '/blog',
    ...blogPosts.map((b) => `/blog/${b.slug}`),
    '/playground',
    '/github',
  ];
}

export { socials };
