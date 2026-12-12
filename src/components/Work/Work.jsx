import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiArrowUpRight, FiLock } from 'react-icons/fi';
import { projects, githubUsername } from '../../data/content';
import { projectImages } from '../../data/images';
import styles from './Work.module.css';

gsap.registerPlugin(ScrollTrigger);

const pad = (n) => String(n).padStart(2, '0');

/*
 * The reel. On wide screens the section pins and the projects travel
 * horizontally as you scroll — one frame per project, like a film strip.
 * On touch / narrow screens / reduced motion it becomes a vertical stack.
 */
export default function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(1);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const frames = Array.from(track.children);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: () => {
            // The current frame is the one nearest the middle of the screen
            const mid = window.innerWidth / 2;
            let best = 0;
            let bestDist = Infinity;
            frames.forEach((f, i) => {
              const r = f.getBoundingClientRect();
              const d = Math.abs(r.left + r.width / 2 - mid);
              if (d < bestDist) {
                bestDist = d;
                best = i;
              }
            });
            setCurrent(Math.min(projects.length, best + 1));
          },
        },
      });

      // Each screenshot drifts inside its frame — parallax against the reel
      gsap.utils.toArray(`.${styles.shotImg}`).forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          },
        );
      });

      // Refresh once fonts/images settle so pin distances are exact
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      document.fonts?.ready.then(refresh);
      return () => window.removeEventListener('load', refresh);
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className={styles.section}>
      <div className={styles.head}>
        <div>
          <p className="eyebrow">Scene 02 / Selected work</p>
          <h2 className={styles.title}>Selected builds, frame by frame.</h2>
        </div>
        <div className={styles.counter} aria-hidden="true">
          <span className={styles.counterNow}>{pad(current)}</span>
          <span className={styles.counterTotal}>/ {pad(projects.length)}</span>
        </div>
      </div>

      <div className={styles.viewport}>
        <ol ref={trackRef} className={styles.track}>
          {projects.map((p, i) => (
            <li key={p.id} className={styles.frame}>
              <Link
                to={`/work/${p.id}`}
                className={styles.shot}
                data-cursor="view"
                data-cursor-text="Case study"
                aria-label={`${p.name} — read the case study`}
              >
                <span className={styles.corners} aria-hidden="true"><i /><i /><i /><i /></span>
                {projectImages[p.id] && (
                  <img
                    src={projectImages[p.id]}
                    alt={`${p.name} — ${p.tag} built by Tameem Opadijo`}
                    className={styles.shotImg}
                    loading={i < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    width="1600"
                    height="768"
                  />
                )}
                <span className={styles.shotMeta} aria-hidden="true">
                  <span>{pad(i + 1)}</span>
                  <span>{p.year || p.liveDemo?.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                </span>
              </Link>

              <div className={styles.info}>
                <div className={styles.infoTop}>
                  <p className={styles.tag}>{p.tag}</p>
                  <h3 className={styles.name}>{p.name}</h3>
                </div>
                <p className={styles.desc}>{p.description}</p>
                {p.role && <p className={styles.role}>{p.role}</p>}
                {p.stack?.length > 0 && (
                  <ul className={styles.stack} aria-label="Built with">
                    {p.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                )}
                <div className={styles.actions}>
                  <Link to={`/work/${p.id}`} className={styles.primary} data-cursor="hover">
                    Read the case study
                  </Link>
                  {p.liveDemo && (
                    <a href={p.liveDemo} target="_blank" rel="noreferrer" className={styles.iconLink} data-cursor="hover" data-cursor-text="Live">
                      Live site <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                  {p.privateCode && (
                    <span className={styles.private} title="Client or company code — not public">
                      <FiLock aria-hidden="true" /> Private code
                    </span>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className={styles.iconLink} data-cursor="hover" data-cursor-text="Code" aria-label={`${p.name} source on GitHub`}>
                      <FiGithub aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}

          <li className={`${styles.frame} ${styles.endFrame}`}>
            <p className={styles.endTitle}>More in the archive.</p>
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className={styles.endLink}
              data-cursor="hover"
            >
              <FiGithub aria-hidden="true" /> github.com/{githubUsername}
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}
