import { stack } from '../../data/content';
import styles from './TechMarquee.module.css';

export default function TechMarquee() {
  const items = [...stack, ...stack];

  return (
    <div className={styles.wrap} aria-label={`Tools: ${stack.join(', ')}`} role="img">
      <div className={styles.track} aria-hidden="true">
        {items.map((tech, i) => (
          <span key={`${tech}-${i}`} className={`${styles.item} ${i % 2 ? styles.outline : ''}`}>
            {tech}
            <span className={styles.dot} />
          </span>
        ))}
      </div>
    </div>
  );
}
