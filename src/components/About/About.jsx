import { motion } from 'framer-motion';
import Counter from '../Counter';
import ScrollWords from '../HUD/ScrollWords';
import { profile, aboutStats, skillCategories } from '../../data/content';
import styles from './About.module.css';

const PRINCIPLES = [
  {
    title: 'Craft over speed',
    text: 'Every interface ships fast, but never at the cost of the 200ms that make it feel considered.',
  },
  {
    title: 'Systems, not screens',
    text: 'Component architecture designed like UI — reusable, composable, built to outlast the first release.',
  },
  {
    title: 'Show the work',
    text: 'Case studies over claims. If a page is called optimized, the Lighthouse score is in the repo.',
  },
];

const STATS = [
  { value: aboutStats.roles, label: 'Roles and internships' },
  { value: aboutStats.projects, suffix: '+', label: 'Projects shipped' },
  { value: skillCategories.reduce((n, c) => n + c.skills.length, 0), label: 'Tools across the stack' },
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <p className="eyebrow">Scene 01 / About</p>

        <ScrollWords
          as="h2"
          className={styles.manifesto}
          text="I started with curiosity about why some interfaces feel good. Now I build the whole product — the screen, the server, the data and the AI behind it — and chase that feeling through every layer."
        />

        <div className={styles.grid}>
          <div className={styles.bioCol}>
            <p className={styles.bio}>{profile.bio}</p>
            <p className={styles.bio}>
              That curiosity turned into two internships, a growing production role, and a habit of
              rebuilding the same idea until it earns its place here — not because it&rsquo;s finished,
              but because it&rsquo;s honest about what it does well.
            </p>
            <p className={styles.bio}>
              I&rsquo;m also the co-founder, Co-CEO and CTO of {profile.venture.name}, where I lead
              the technology and share responsibility for where the company goes next.
            </p>
          </div>

          <div className={styles.side}>
            <div className={styles.venture}>
              <span className={styles.ventureLabel}>Currently building</span>
              {profile.venture.url ? (
                <a href={profile.venture.url} target="_blank" rel="noreferrer" className={styles.ventureName} data-cursor="hover">
                  {profile.venture.name}
                </a>
              ) : (
                <span className={styles.ventureName}>{profile.venture.name}</span>
              )}
              <span className={styles.ventureRole}>{profile.venture.role}</span>
            </div>

          <dl className={styles.stats}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.statLabel}>{s.label}</dt>
                <dd>
                  <Counter value={s.value} suffix={s.suffix} className={styles.statNumber} />
                </dd>
              </div>
            ))}
          </dl>
          </div>
        </div>

        <ul className={styles.principles}>
          {PRINCIPLES.map((v, i) => (
            <motion.li
              key={v.title}
              className={styles.principle}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
            >
              <h3 className={styles.principleTitle}>{v.title}</h3>
              <p className={styles.principleText}>{v.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
