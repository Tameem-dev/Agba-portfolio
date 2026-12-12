import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import NeuralScene from './NeuralScene';
import Magnetic from '../Magnetic';
import LagosClock from '../HUD/LagosClock';
import { profile } from '../../data/content';
import { asset } from '../../utils/asset';
import styles from './Hero.module.css';

const EASE = [0.16, 1, 0.3, 1];

function Letters({ word, delay, ready }) {
  return (
    <span className={styles.word} aria-hidden="true">
      {word.split('').map((ch, i) => (
        <span key={`${ch}-${i}`} className={styles.charMask}>
          <motion.span
            className={styles.char}
            initial={{ y: '110%', filter: 'blur(8px)' }}
            animate={ready ? { y: '0%', filter: 'blur(0px)', transitionEnd: { filter: 'none' } } : {}}
            transition={{ duration: 1.1, delay: delay + i * 0.045, ease: EASE }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ ready }) {
  const sectionRef = useRef(null);
  const scrollRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollRef.current = v;
  });

  // Scroll-out: the title recedes into depth while the horizon drops away
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentBlur = useTransform(scrollYProgress, [0, 0.7], ['blur(0px)', 'blur(10px)']);

  const [first, ...rest] = profile.name.split(' ');
  const last = rest.join(' ');

  return (
    <section id="top" ref={sectionRef} className={styles.hero}>
      <NeuralScene scrollRef={scrollRef} />

      <motion.div
        className={styles.content}
        style={{ y: contentY, scale: contentScale, opacity: contentOpacity, filter: contentBlur }}
      >
        <motion.p
          className={styles.status}
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
        >
          <span className={styles.statusDot} />
          {profile.role}, open to new work
        </motion.p>

        <h1 className={styles.title} aria-label={profile.name}>
          <Letters word={first} delay={0.35} ready={ready} />
          <Letters word={last} delay={0.6} ready={ready} />
        </h1>

        <motion.div
          className={styles.lower}
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.25, duration: 0.9, ease: EASE }}
        >
          <p className={styles.tagline}>{profile.tagline}</p>

          <div className={styles.ctaRow}>
            <Magnetic href="#work" className={styles.ctaPrimary} data-cursor="hover" data-cursor-text="Roll">
              <span>See the work</span>
            </Magnetic>
            <Magnetic href="#contact" className={styles.ctaGhost} data-cursor="hover">
              Start a project
            </Magnetic>
            <Magnetic
              href={asset('Resume.pdf')}
              target="_blank"
              rel="noreferrer"
              className={styles.ctaGhost}
              data-cursor="hover"
              data-cursor-text="Open"
            >
              Résumé
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.hud}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 1 }}
        aria-hidden="true"
      >
        <span className={styles.hudItem}>
          {profile.location}
          <span className={styles.hudFaint}>6.5244° N, 3.3792° E</span>
        </span>
        <span className={styles.scrollCue}>
          <span className={styles.scrollLine} />
          Scroll to descend
        </span>
        <span className={`${styles.hudItem} ${styles.hudRight}`}>
          <LagosClock />
          <span className={styles.hudFaint}>Local time</span>
        </span>
      </motion.div>
    </section>
  );
}
