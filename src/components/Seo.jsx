import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoFor, SITE_URL, SITE_NAME, OG_IMAGE } from '../data/seo';

function upsert(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

const meta = (attr, key, content) =>
  upsert(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  }, { content });

/** Keeps title, description, canonical, social tags and JSON-LD in step with the route. */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const s = seoFor(pathname);
    const url = `${SITE_URL}${s.path === '/' ? '/' : s.path}`;
    document.title = s.title;
    meta('name', 'description', s.description);
    meta('property', 'og:title', s.title);
    meta('property', 'og:description', s.description);
    meta('property', 'og:url', url);
    meta('property', 'og:type', s.type);
    meta('property', 'og:site_name', SITE_NAME);
    meta('property', 'og:image', OG_IMAGE);
    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:title', s.title);
    meta('name', 'twitter:description', s.description);
    meta('name', 'twitter:image', OG_IMAGE);
    upsert('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.rel = 'canonical';
      return l;
    }, { href: url });
    const ld = upsert('script#ld-json', () => {
      const sc = document.createElement('script');
      sc.id = 'ld-json';
      sc.type = 'application/ld+json';
      return sc;
    }, {});
    ld.textContent = JSON.stringify(s.jsonLd);
  }, [pathname]);

  return null;
}
