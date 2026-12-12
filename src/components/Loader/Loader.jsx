import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Loader.module.css';

/*
 * Title card. Plays once per session (a short version on repeat visits),
 * can be skipped with any click or key, and opens like a shutter onto the hero.
 */
const KEY = 'agbadev:title-card-seen';

function timecode(ms) {
  const totalFrames = Math.floor(ms / (1000 / 24));
  const f = totalFrames % 24;
  const s = Math.floor(totalFrames / 24) % 60;
  return `00:00:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
}

export default function Loader({ onDone }) {
  const [open, setOpen] = useState(false);
  const [tc, setTc] = useState('00:00:00:00');
  const doneRef = useRef(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
      sessionStorage.setItem(KEY, '1');
    } catch { /* storage blocked — just play the full version */ }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const length = reduce ? 400 : seen ? 1100 : 2600;

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setOpen(true);
      onDone?.();
    };

    const start = performance.now();
    let raf;
    const tick = (now) => {
      setTc(timecode(now - start));
      if (!doneRef.current) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timer = setTimeout(finish, length);
    const skip = () => finish();
    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
  }, [onDone]);

  const shutter = { duration: 1.1, ease: [0.76, 0, 0.24, 1] };

  return (
    <AnimatePresence>
      {!open && (
        <motion.div className={styles.loader} key="card" exit={{ transition: { duration: 1.2 } }} role="presentation">
          <motion.div className={`${styles.panel} ${styles.top}`} exit={{ y: '-100%' }} transition={shutter} />
          <motion.div className={`${styles.panel} ${styles.bottom}`} exit={{ y: '100%' }} transition={shutter} />

          <motion.div
            className={styles.card}
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.p
              className={styles.pre}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              A Lagos production
            </motion.p>
            <motion.p
              className={styles.brand}
              initial={{ opacity: 0, letterSpacing: '0.9em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ delay: 0.3, duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            >
              AGBA DEV
            </motion.p>
            <motion.span
              className={styles.rule}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
            />
          </motion.div>

          <motion.div className={styles.meta} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <span className={styles.rec}><span className={styles.recDot} /> {tc}</span>
            <span>Press any key to skip</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
