import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useDocumentHead from '../../hooks/useDocumentHead';
import styles from './Playground.module.css';

const JsRuntime = lazy(() => import('./tools/JsRuntime'));
const ApiClient = lazy(() => import('./tools/ApiClient'));
const AlgoVisualizer = lazy(() => import('./tools/AlgoVisualizer'));
const RegexLab = lazy(() => import('./tools/RegexLab'));
const DataTools = lazy(() => import('./tools/DataTools'));
const WebSandbox = lazy(() => import('./tools/WebSandbox'));

const TOOLS = [
  { key: 'runtime', label: 'JS runtime', blurb: 'Run JavaScript in an isolated sandbox and read the console output. Load an example — an LRU cache, a debounce, async concurrency — or write your own.', Comp: JsRuntime },
  { key: 'api', label: 'API client', blurb: 'Send real HTTP requests to public REST APIs and inspect status, timing, headers and the JSON response.', Comp: ApiClient },
  { key: 'algorithms', label: 'Algorithms', blurb: 'Watch sorting algorithms work step by step, with live counts of comparisons and writes so the complexity is visible.', Comp: AlgoVisualizer },
  { key: 'regex', label: 'Regex lab', blurb: 'Build a regular expression, see every match highlighted as you type, and inspect capture groups.', Comp: RegexLab },
  { key: 'data', label: 'JSON & JWT', blurb: 'Validate and format JSON, and decode a JSON Web Token to read its header, payload and expiry — all locally in your browser.', Comp: DataTools },
  { key: 'web', label: 'Web sandbox', blurb: 'The classic: edit HTML, CSS and JavaScript and watch the preview update as you type.', Comp: WebSandbox },
];

export default function Playground() {
  const [active, setActive] = useState('runtime');
  const tool = TOOLS.find((t) => t.key === active);
  useDocumentHead({ title: 'Playground', description: 'An engineering playground: JavaScript runtime, API client, algorithm visualizer, regex lab, JSON and JWT tools, and a web sandbox.' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={styles.page}>
      <div className="container">
        <p className="eyebrow">Playground</p>
        <h1 className={styles.title}>Engineering playground</h1>
        <p className={styles.sub}>
          Small working tools from the way I build software — runtime, network, algorithms and data. Everything runs in your browser.
        </p>

        <div className={styles.toolTabs} role="tablist" aria-label="Tools">
          {TOOLS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active === t.key}
              className={`${styles.toolTab} ${active === t.key ? styles.toolTabActive : ''}`}
              onClick={() => setActive(t.key)}
            >
              {active === t.key && (
                <motion.span layoutId="pg-tab" className={styles.toolTabGlow} transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
              )}
              <span className={styles.toolTabLabel}>{t.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.section
            key={active}
            role="tabpanel"
            aria-label={tool.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className={styles.blurb}>{tool.blurb}</p>
            <Suspense fallback={<div className={styles.loading}>Loading tool…</div>}>
              <tool.Comp />
            </Suspense>
          </motion.section>
        </AnimatePresence>
      </div>
    </main>
  );
}
