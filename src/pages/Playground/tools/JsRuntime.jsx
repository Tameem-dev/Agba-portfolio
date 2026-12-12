import { useCallback, useEffect, useRef, useState } from 'react';
import { FiPlay, FiTrash2 } from 'react-icons/fi';
import styles from '../Playground.module.css';

const EXAMPLES = {
  'LRU cache': `// Least-recently-used cache in O(1) using Map insertion order
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value); // mark as most recent
    return value;
  }
  set(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
      console.log('evicted', oldest);
    }
  }
}

const cache = new LRUCache(2);
cache.set('a', 1);
cache.set('b', 2);
cache.get('a');      // 'a' is now most recent
cache.set('c', 3);   // evicts 'b'
console.log([...cache.map.keys()]);`,

  'Async concurrency': `// Run async jobs with a concurrency limit — a common backend pattern
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function mapWithLimit(items, limit, fn) {
  const results = [];
  let next = 0;
  async function worker(id) {
    while (next < items.length) {
      const i = next++;
      console.log(\`worker \${id} → job \${items[i]}\`);
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: limit }, (_, k) => worker(k + 1)));
  return results;
}

const start = performance.now();
const out = await mapWithLimit([1, 2, 3, 4, 5, 6], 2, async (n) => {
  await sleep(100 * n);
  return n * n;
});
console.log('results', out);
console.log(\`took \${Math.round(performance.now() - start)}ms\`);`,

  'Debounce': `// Debounce: collapse bursts of calls into one
function debounce(fn, wait) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

const search = debounce((q) => console.log('searching for', q), 200);
['r', 're', 'rea', 'reac', 'react'].forEach((q, i) =>
  setTimeout(() => search(q), i * 50)
);
// Only "react" is searched — after typing stops for 200ms`,

  'Binary search': `// Binary search: O(log n) lookup in a sorted array
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1, steps = 0;
  while (lo <= hi) {
    steps++;
    const mid = (lo + hi) >> 1;
    if (arr[mid] === target) return { index: mid, steps };
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return { index: -1, steps };
}

const sorted = Array.from({ length: 1_000_000 }, (_, i) => i * 2);
console.log(binarySearch(sorted, 777_778));
console.log(binarySearch(sorted, 5)); // odd numbers aren't present`,

  'Event emitter': `// Minimal pub/sub — the core of most event-driven systems
class Emitter {
  #handlers = new Map();
  on(event, fn) {
    (this.#handlers.get(event) ?? this.#handlers.set(event, new Set()).get(event)).add(fn);
    return () => this.#handlers.get(event).delete(fn); // unsubscribe
  }
  emit(event, payload) {
    this.#handlers.get(event)?.forEach((fn) => fn(payload));
  }
}

const bus = new Emitter();
const off = bus.on('order:created', (o) => console.log('email receipt to', o.email));
bus.on('order:created', (o) => console.log('reserve stock for', o.items));
bus.emit('order:created', { email: 'ada@example.com', items: ['keyboard'] });
off();
bus.emit('order:created', { email: 'bola@example.com', items: ['mouse'] });`,
};

const TIMEOUT_MS = 4000;

// The sandbox: a script-only iframe with no access to this page, cookies or storage.
// Console calls are forwarded to the parent with postMessage.
function sandboxDoc(code, runId) {
  const safe = JSON.stringify(code);
  return `<!doctype html><html><body><script>
const RUN = ${JSON.stringify(runId)};
const send = (level, args) => parent.postMessage({ RUN, level, args: args.map(fmt) }, '*');
function fmt(v) {
  if (typeof v === 'string') return v;
  if (v instanceof Error) return v.name + ': ' + v.message;
  try { return JSON.stringify(v, (k, x) => typeof x === 'bigint' ? x + 'n' : x instanceof Map ? Object.fromEntries(x) : x instanceof Set ? [...x] : x, 2) ?? String(v); }
  catch { return String(v); }
}
['log','info','warn','error'].forEach((l) => { console[l] = (...a) => send(l, a); });
window.onerror = (m) => send('error', [String(m)]);
window.onunhandledrejection = (e) => send('error', ['Unhandled rejection: ' + fmt(e.reason)]);
(async () => {
  const t0 = performance.now();
  try {
    const fn = new (Object.getPrototypeOf(async function(){}).constructor)(${safe});
    await fn();
    const ms = performance.now() - t0;
    // brief grace period so timers started by the code can still log
    setTimeout(() => parent.postMessage({ RUN, done: true, ms }, '*'), 400);
  } catch (e) {
    send('error', [e]);
    parent.postMessage({ RUN, done: true, ms: performance.now() - t0 }, '*');
  }
})();
<\/script></body></html>`;
}

export default function JsRuntime() {
  const [example, setExample] = useState('LRU cache');
  const [code, setCode] = useState(EXAMPLES['LRU cache']);
  const [lines, setLines] = useState([]);
  const [running, setRunning] = useState(false);
  const [doc, setDoc] = useState('');
  const runRef = useRef('');
  const timerRef = useRef(null);

  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data;
      if (!d || d.RUN !== runRef.current) return;
      if (d.done) {
        clearTimeout(timerRef.current);
        setRunning(false);
        setLines((l) => [...l, { level: 'meta', text: `Finished in ${d.ms.toFixed(1)} ms` }]);
        return;
      }
      setLines((l) => [...l, { level: d.level, text: d.args.join(' ') }].slice(-300));
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const run = useCallback(() => {
    const id = Math.random().toString(36).slice(2);
    runRef.current = id;
    setLines([]);
    setRunning(true);
    setDoc(sandboxDoc(code, id));
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      // Kill runaway code (infinite loops) by tearing the sandbox down
      setDoc('');
      setRunning(false);
      setLines((l) => [...l, { level: 'error', text: `Stopped after ${TIMEOUT_MS / 1000}s — check for an infinite loop.` }]);
    }, TIMEOUT_MS);
  }, [code]);

  const onKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const { selectionStart: a, selectionEnd: b } = el;
      const next = `${code.slice(0, a)}  ${code.slice(b)}`;
      setCode(next);
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = a + 2; });
    }
  };

  return (
    <div className={styles.workspace}>
      <div className={styles.pane}>
        <div className={styles.paneBar}>
          <label className={styles.inlineLabel}>
            Example
            <select
              className={styles.select}
              value={example}
              onChange={(e) => {
                setExample(e.target.value);
                setCode(EXAMPLES[e.target.value]);
                setLines([]);
              }}
            >
              {Object.keys(EXAMPLES).map((k) => <option key={k}>{k}</option>)}
            </select>
          </label>
          <button type="button" className={styles.runBtn} onClick={run} disabled={running}>
            <FiPlay aria-hidden="true" /> {running ? 'Running…' : 'Run'}
          </button>
        </div>
        <textarea
          className={styles.editor}
          spellCheck={false}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="JavaScript code"
        />
        <p className={styles.hint}>Ctrl / ⌘ + Enter to run. Top-level await works.</p>
      </div>

      <div className={styles.pane}>
        <div className={styles.paneBar}>
          <span>Console</span>
          <button type="button" className={styles.ghostBtn} onClick={() => setLines([])} aria-label="Clear console">
            <FiTrash2 aria-hidden="true" /> Clear
          </button>
        </div>
        <div className={styles.console} role="log" aria-live="polite">
          {lines.length === 0 && <p className={styles.consoleEmpty}>Press Run to execute the code. Output appears here.</p>}
          {lines.map((l, i) => (
            <pre key={i} className={`${styles.line} ${styles[`line_${l.level}`] || ''}`}>{l.text}</pre>
          ))}
        </div>
        {doc && <iframe title="JavaScript sandbox" sandbox="allow-scripts" srcDoc={doc} className={styles.hiddenFrame} />}
      </div>
    </div>
  );
}
