import { motion } from 'framer-motion';
import { testimonials } from '../../data/content';
import styles from './Testimonials.module.css';

/*
 * Only real, attributed quotes are shown. Entries marked `placeholder: true`
 * in content.js are skipped, and the section hides itself when none remain —
 * so nothing invented ever reaches a recruiter.
 */
export default function Testimonials() {
  const real = testimonials.filter((t) => !t.placeholder);
  if (real.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className="container">
        <p className="eyebrow">In their words</p>
        <h2 id="testimonials-title" className={styles.headline}>From people I&rsquo;ve shipped with</h2>

        <div className={styles.grid}>
          {real.map((t, i) => (
            <motion.figure
              key={t.name}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <blockquote className={styles.quote}>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className={styles.person}>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.title}>{t.title}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
