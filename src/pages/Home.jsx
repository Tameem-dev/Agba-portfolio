import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Experience from '../components/Experience/Experience';
import Skills from '../components/Skills/Skills';
import TechMarquee from '../components/Marquee/TechMarquee';
import Work from '../components/Work/Work';
import Services from '../components/Services/Services';
import Testimonials from '../components/Testimonials/Testimonials';
import Contact from '../components/Contact/Contact';
import useDocumentHead from '../hooks/useDocumentHead';
import { profile } from '../data/content';

export default function Home({ ready }) {
  const location = useLocation();
  useDocumentHead({ description: `${profile.name} (${profile.alias}) — ${profile.role} in Lagos. ${profile.tagline}` });

  useEffect(() => {
    if (!location.hash) return undefined;
    const id = location.hash.replace('#', '');
    // Let layout (and the pinned work reel) settle before measuring
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 200);
    return () => clearTimeout(t);
  }, [location.hash]);

  return (
    <main>
      <Hero ready={ready} />
      <About />
      <Work />
      <Experience />
      <TechMarquee />
      <Skills />
      <Services />
      {/* Renders nothing until real, attributed quotes are added in content.js */}
      <Testimonials />
      <Contact />
    </main>
  );
}
