import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const blur = useTransform(progress, range, ['blur(4px)', 'blur(0px)']);
  return (
    <motion.span style={{ opacity, filter: blur, display: 'inline-block', marginRight: '0.26em' }}>
      {children}
    </motion.span>
  );
}

/** Text that develops word by word as it travels up the screen, like film in a tray. */
export default function ScrollWords({ text, className, as = 'p' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  const Tag = motion[as] || motion.p;

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={`${w}-${i}`} progress={scrollYProgress} range={[start, end]}>
              {w}
            </Word>
          );
        })}
      </span>
    </Tag>
  );
}
