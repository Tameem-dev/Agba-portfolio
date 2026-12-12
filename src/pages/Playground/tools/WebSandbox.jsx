import { useEffect, useRef, useState } from 'react';
import styles from '../Playground.module.css';

const DEFAULTS = {
  html: `<div class="card">
  <h1>Hello from Agba Dev</h1>
  <p>Edit any tab — this preview updates as you type.</p>
  <button id="btn">Click me</button>
</div>`,
  css: `body {
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
  background: #03050c;
  color: #ece7dc;
}
.card { text-align: center; padding: 2rem; }
button {
  margin-top: 1rem;
  padding: 0.7rem 1.4rem;
  border-radius: 100px;
  border: none;
  background: #ffb15c;
  color: #03050c;
  font-weight: 600;
  cursor: pointer;
}`,
  js: `let clicks = 0;
document.getElementById('btn').addEventListener('click', () => {
  clicks += 1;
  document.querySelector('h1').textContent = \`Clicked \${clicks} time\${clicks === 1 ? '' : 's'}\`;
});`,
};

const TABS = [
  { key: 'html', label: 'HTML' },
  { key: 'css', label: 'CSS' },
  { key: 'js', label: 'JS' },
];

export default function WebSandbox() {
  const [code, setCode] = useState(DEFAULTS);
  const [tab, setTab] = useState('html');
  const [doc, setDoc] = useState('');
  const t = useRef(null);

  useEffect(() => {
    clearTimeout(t.current);
    t.current = setTimeout(() => {
      setDoc(`<!doctype html><html><head><style>${code.css}</style></head><body>${code.html}<script>try{${code.js}}catch(e){document.body.insertAdjacentHTML('beforeend','<pre style="color:#ff6a3d">'+e+'</pre>')}<\/script></body></html>`);
    }, 300);
    return () => clearTimeout(t.current);
  }, [code]);

  return (
    <div className={styles.workspace}>
      <div className={styles.pane}>
        <div className={styles.paneBar}>
          <span className={styles.segment} role="tablist" aria-label="Language">
            {TABS.map((x) => (
              <button key={x.key} type="button" role="tab" aria-selected={tab === x.key} className={tab === x.key ? styles.segActive : ''} onClick={() => setTab(x.key)}>
                {x.label}
              </button>
            ))}
          </span>
        </div>
        <textarea
          className={styles.editor}
          spellCheck={false}
          value={code[tab]}
          onChange={(e) => setCode((c) => ({ ...c, [tab]: e.target.value }))}
          aria-label={`${tab.toUpperCase()} code`}
        />
      </div>
      <div className={styles.pane}>
        <div className={styles.paneBar}><span>Live preview</span></div>
        <iframe title="Web sandbox preview" className={styles.iframe} sandbox="allow-scripts" srcDoc={doc} />
      </div>
    </div>
  );
}
