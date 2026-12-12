import { services } from '../../data/content';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <p className="eyebrow">Scene 05 / Services</p>
        <h2 className={styles.headline}>What I can take off your plate.</h2>

        <ul className={styles.grid}>
          {services.map((s) => (
            <li key={s.title} className={styles.card}>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.text}>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
