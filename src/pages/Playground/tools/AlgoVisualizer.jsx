import { useEffect, useRef, useState } from 'react';
import { FiPlay, FiPause, FiShuffle } from 'react-icons/fi';
import styles from '../Playground.module.css';

/*
 * Each algorithm is a generator that yields a frame after every comparison or
 * write. The UI just steps the generator — the algorithms stay readable.
 */
function* bubble(a) {
  const n = a.length;
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n - i - 1; j += 1) {
      yield { cmp: [j, j + 1] };
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        yield { write: [j, j + 1] };
      }
    }
  }
}

function* insertion(a) {
  for (let i = 1; i < a.length; i += 1) {
    let j = i;
    while (j > 0) {
      yield { cmp: [j - 1, j] };
      if (a[j - 1] <= a[j]) break;
      [a[j - 1], a[j]] = [a[j], a[j - 1]];
      yield { write: [j - 1, j] };
      j -= 1;
    }
  }
}

function* merge(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return;
  const mid = (lo + hi) >> 1;
  yield* merge(a, lo, mid);
  yield* merge(a, mid + 1, hi);
  const left = a.slice(lo, mid + 1);
  const right = a.slice(mid + 1, hi + 1);
  let i = 0;
  let j = 0;
  let k = lo;
  while (i < left.length && j < right.length) {
    yield { cmp: [lo + i, mid + 1 + j] };
    a[k] = left[i] <= right[j] ? left[i++] : right[j++];
    yield { write: [k] };
    k += 1;
  }
  while (i < left.length) { a[k] = left[i++]; yield { write: [k] }; k += 1; }
  while (j < right.length) { a[k] = right[j++]; yield { write: [k] }; k += 1; }
}

function* quick(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return;
  const pivot = a[hi];
  let i = lo;
  for (let j = lo; j < hi; j += 1) {
    yield { cmp: [j, hi] };
    if (a[j] < pivot) {
      [a[i], a[j]] = [a[j], a[i]];
      yield { write: [i, j] };
      i += 1;
    }
  }
  [a[i], a[hi]] = [a[hi], a[i]];
  yield { write: [i, hi] };
  yield* quick(a, lo, i - 1);
  yield* quick(a, i + 1, hi);
}

const ALGOS = {
  'Quick sort': { fn: quick, big: 'O(n log n) average, O(n²) worst' },
  'Merge sort': { fn: merge, big: 'O(n log n), stable, O(n) extra memory' },
  'Insertion sort': { fn: insertion, big: 'O(n²), fast on nearly-sorted data' },
  'Bubble sort': { fn: bubble, big: 'O(n²), mostly a teaching example' },
};

const shuffled = (n) => {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export default function AlgoVisualizer() {
  const [algo, setAlgo] = useState('Quick sort');
  const [size, setSize] = useState(48);
  const [speed, setSpeed] = useState(6);
  const [arr, setArr] = useState(() => shuffled(48));
  const [hi, setHi] = useState({ cmp: [], write: [] });
  const [stats, setStats] = useState({ cmp: 0, write: 0 });
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);

  const work = useRef(null);
  const gen = useRef(null);
  const raf = useRef(0);

  const reset = (n = size) => {
    cancelAnimationFrame(raf.current);
    const a = shuffled(n);
    work.current = a.slice();
    gen.current = null;
    setArr(a);
    setHi({ cmp: [], write: [] });
    setStats({ cmp: 0, write: 0 });
    setPlaying(false);
    setDone(false);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  useEffect(() => {
    if (!playing) return undefined;
    if (!gen.current) {
      work.current = arr.slice();
      gen.current = ALGOS[algo].fn(work.current);
    }
    const tick = () => {
      let frame;
      let c = 0;
      let w = 0;
      for (let s = 0; s < speed; s += 1) {
        const step = gen.current.next();
        if (step.done) {
          setArr(work.current.slice());
          setHi({ cmp: [], write: [] });
          setPlaying(false);
          setDone(true);
          setStats((st) => ({ cmp: st.cmp + c, write: st.write + w }));
          return;
        }
        frame = step.value;
        if (frame.cmp) c += 1;
        if (frame.write) w += 1;
      }
      setArr(work.current.slice());
      setHi({ cmp: frame.cmp || [], write: frame.write || [] });
      setStats((st) => ({ cmp: st.cmp + c, write: st.write + w }));
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, speed, algo, arr]);

  const max = arr.length;

  return (
    <div className={styles.stack}>
      <div className={styles.controls}>
        <label className={styles.inlineLabel}>
          Algorithm
          <select className={styles.select} value={algo} onChange={(e) => { setAlgo(e.target.value); reset(); }} disabled={playing}>
            {Object.keys(ALGOS).map((k) => <option key={k}>{k}</option>)}
          </select>
        </label>
        <label className={styles.inlineLabel}>
          Items: {size}
          <input type="range" min="10" max="120" value={size} disabled={playing} onChange={(e) => { const n = Number(e.target.value); setSize(n); reset(n); }} />
        </label>
        <label className={styles.inlineLabel}>
          Speed
          <input type="range" min="1" max="30" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
        </label>
        <div className={styles.controlBtns}>
          <button type="button" className={styles.ghostBtn} onClick={() => reset()}>
            <FiShuffle aria-hidden="true" /> Shuffle
          </button>
          <button type="button" className={styles.runBtn} onClick={() => (done ? reset() : setPlaying((p) => !p))}>
            {playing ? <><FiPause aria-hidden="true" /> Pause</> : <><FiPlay aria-hidden="true" /> {done ? 'Reset' : 'Sort'}</>}
          </button>
        </div>
      </div>

      <div className={styles.bars} role="img" aria-label={`${algo} visualisation of ${arr.length} bars`}>
        {arr.map((v, i) => {
          const cls = hi.write.includes(i) ? styles.barWrite : hi.cmp.includes(i) ? styles.barCmp : done ? styles.barDone : '';
          return <span key={i} className={`${styles.bar} ${cls}`} style={{ height: `${(v / max) * 100}%` }} />;
        })}
      </div>

      <dl className={styles.statsRow}>
        <div><dt>Complexity</dt><dd>{ALGOS[algo].big}</dd></div>
        <div><dt>Comparisons</dt><dd className={styles.num}>{stats.cmp.toLocaleString()}</dd></div>
        <div><dt>Writes</dt><dd className={styles.num}>{stats.write.toLocaleString()}</dd></div>
        <div><dt>Status</dt><dd>{done ? 'Sorted' : playing ? 'Running' : 'Ready'}</dd></div>
      </dl>
    </div>
  );
}
