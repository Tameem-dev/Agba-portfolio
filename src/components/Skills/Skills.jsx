import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../../data/content';
import styles from './Skills.module.css';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].category);
  const current = skillCategories.find((c) => c.category === activeCategory);
  const total = skillCategories.reduce((n, c) => n + c.skills.length, 0);

  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Scene 04 / Skills</p>
            <h2 className={styles.headline}>The full stack, layer by layer.</h2>
          </div>
          <p className={styles.sub}>
            {total} tools across the interface, the server, the data and the AI that ties it together.
          </p>
        </div>

        <div className={styles.panel}>
          <div className={styles.tabs} role="tablist" aria-label="Skill layers">
            {skillCategories.map((c) => {
              const active = activeCategory === c.category;
              return (
                <button
                  key={c.category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`${styles.tab} ${active ? styles.tabActive : ''}`}
                  onClick={() => setActiveCategory(c.category)}
                >
                  {active && <motion.span layoutId="skill-tab" className={styles.tabGlow} transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  <span className={styles.tabLabel}>{c.category}</span>
                  <span className={styles.tabCount}>{c.skills.length}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              role="tabpanel"
              className={styles.body}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.bodyHead}>
                <h3 className={styles.layer}>{current.category}</h3>
                {current.note && <p className={styles.note}>{current.note}</p>}
              </div>
              <ul className={styles.chips}>
                {current.skills.map((skill, i) => (
                  <motion.li
                    key={skill}
                    className={styles.chip}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.035, duration: 0.35 }}
                  >
                    <span className={styles.chipDot} aria-hidden="true" />
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
