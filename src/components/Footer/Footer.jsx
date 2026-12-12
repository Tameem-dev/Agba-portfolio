import { Link } from 'react-router-dom';
import { FiArrowUp } from 'react-icons/fi';
import { profile, socials, nav, pages } from '../../data/content';
import { asset } from '../../utils/asset';
import styles from './Footer.module.css';

/* End credits. */
export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.credits}`}>
        <dl className={styles.roll}>
          <div><dt>Designed and engineered by</dt><dd>{profile.name}</dd></div>
          <div><dt>Filmed on location in</dt><dd>{profile.location}</dd></div>
          <div><dt>Built with</dt><dd>React, GSAP, Framer Motion and a hand-drawn canvas neural network</dd></div>
        </dl>

        <nav className={styles.cols} aria-label="Footer">
          <div className={styles.col}>
            <span className={styles.colLabel}>On this site</span>
            {nav.map((item) => (
              <Link key={item.id} to={`/#${item.id}`} data-cursor="hover">{item.label}</Link>
            ))}
          </div>
          <div className={styles.col}>
            <span className={styles.colLabel}>Notes and experiments</span>
            {pages.map((p) => (
              <Link key={p.path} to={p.path} data-cursor="hover">{p.label}</Link>
            ))}
            <a href={asset('Resume.pdf')} target="_blank" rel="noreferrer" data-cursor="hover">Résumé</a>
          </div>
          <div className={styles.col}>
            <span className={styles.colLabel}>Elsewhere</span>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" data-cursor="hover">{s.label}</a>
            ))}
          </div>
        </nav>
      </div>

      <div className={styles.wordmark} aria-hidden="true">{profile.alias}</div>

      <div className={`container ${styles.bottom}`}>
        <span>&copy; {year} {profile.name}</span>
        <button type="button" className={styles.toTop} onClick={scrollTop} data-cursor="hover">
          Back to the opening <FiArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
