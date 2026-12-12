import { useEffect, useRef, useState } from 'react';
import styles from './Cursor.module.css';

/* Targeting reticle: a precise dot plus four corner brackets that lag behind
   and widen over anything interactive. Fine pointers only. */
export default function Cursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState('');
  const [variant, setVariant] = useState('default');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mq.matches || reduce) return undefined;
    setEnabled(true);
    document.body.classList.add('has-cursor');

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    };

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.2;
      ring.y += (pos.y - ring.y) * 0.2;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button, input, textarea');
      if (!target) {
        setVariant('default');
        setLabel('');
        return;
      }
      if (target.matches('input, textarea')) {
        setVariant('text');
        setLabel('');
        return;
      }
      setVariant(target.dataset.cursor || 'hover');
      setLabel(target.dataset.cursorText || '');
    };

    const onLeave = () => {
      pos.x = -100;
      pos.y = -100;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
      <div ref={ringRef} className={`${styles.ring} ${styles[variant] || ''}`} aria-hidden="true">
        <span className={styles.frame}>
          <i /><i /><i /><i />
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </div>
    </>
  );
}
