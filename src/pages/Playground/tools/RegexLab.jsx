import { useMemo, useState } from 'react';
import styles from '../Playground.module.css';

const PRESETS = [
  { label: 'Email addresses', pattern: '([\\w.+-]+)@([\\w-]+\\.[\\w.]+)', flags: 'g', text: 'Contact ada@example.com or ops-team@company.co.uk.\nNot an email: hello@world' },
  { label: 'Nigerian phone numbers', pattern: '(\\+234|0)([789][01]\\d)\\s?(\\d{3})\\s?(\\d{4})', flags: 'g', text: 'Call +234 708 533 8022 or 08031234567.\nInvalid: 0601234567' },
  { label: 'ISO dates', pattern: '(\\d{4})-(\\d{2})-(\\d{2})', flags: 'g', text: 'Deployed 2026-12-12, rolled back 2026-12-13.\nLegacy format 12/12/2026 is ignored.' },
  { label: 'Log levels', pattern: '^\\[(ERROR|WARN)\\]\\s(.+)$', flags: 'gm', text: '[INFO] server started on :3000\n[WARN] slow query 1204ms\n[ERROR] connection refused: postgres\n[INFO] retrying' },
];

export default function RegexLab() {
  const [pattern, setPattern] = useState(PRESETS[0].pattern);
  const [flags, setFlags] = useState(PRESETS[0].flags);
  const [text, setText] = useState(PRESETS[0].text);

  const result = useMemo(() => {
    if (!pattern) return { matches: [], error: '' };
    try {
      const f = flags.includes('g') ? flags : `${flags}g`;
      const re = new RegExp(pattern, f);
      const matches = [];
      let m;
      let guard = 0;
      while ((m = re.exec(text)) && guard < 1000) {
        matches.push({ index: m.index, value: m[0], groups: m.slice(1) });
        if (m[0] === '') re.lastIndex += 1; // avoid infinite loops on empty matches
        guard += 1;
        if (!flags.includes('g')) break;
      }
      return { matches, error: '' };
    } catch (err) {
      return { matches: [], error: err.message };
    }
  }, [pattern, flags, text]);

  const highlighted = useMemo(() => {
    const parts = [];
    let last = 0;
    result.matches.forEach((m, i) => {
      if (m.index > last) parts.push(text.slice(last, m.index));
      parts.push(<mark key={i} className={styles.mark}>{m.value || '∅'}</mark>);
      last = m.index + m.value.length;
    });
    parts.push(text.slice(last));
    return parts;
  }, [result, text]);

  return (
    <div className={styles.stack}>
      <div className={styles.chipsRow}>
        {PRESETS.map((p) => (
          <button key={p.label} type="button" className={styles.chip} onClick={() => { setPattern(p.pattern); setFlags(p.flags); setText(p.text); }}>
            {p.label}
          </button>
        ))}
      </div>

      <div className={styles.requestBar}>
        <span className={styles.slash} aria-hidden="true">/</span>
        <input className={styles.urlInput} value={pattern} onChange={(e) => setPattern(e.target.value)} aria-label="Pattern" spellCheck={false} />
        <span className={styles.slash} aria-hidden="true">/</span>
        <input className={`${styles.urlInput} ${styles.flags}`} value={flags} onChange={(e) => setFlags(e.target.value.replace(/[^gimsuy]/g, ''))} aria-label="Flags" spellCheck={false} />
      </div>
      {result.error && <p className={styles.line_error}>{result.error}</p>}

      <div className={styles.workspace}>
        <div className={styles.pane}>
          <div className={styles.paneBar}><span>Test text</span></div>
          <textarea className={styles.editor} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} aria-label="Test text" />
        </div>
        <div className={styles.pane}>
          <div className={styles.paneBar}>
            <span>Matches</span>
            <span className={styles.resMeta}><span className={result.matches.length ? styles.ok : ''}>{result.matches.length} found</span></span>
          </div>
          <div className={styles.console}>
            <pre className={styles.line}>{highlighted}</pre>
            {result.matches.some((m) => m.groups.length) && (
              <table className={styles.groupTable}>
                <thead>
                  <tr><th>#</th><th>Match</th>{result.matches[0].groups.map((_, g) => <th key={g}>Group {g + 1}</th>)}</tr>
                </thead>
                <tbody>
                  {result.matches.map((m, i) => (
                    <tr key={i}><td>{i + 1}</td><td>{m.value}</td>{m.groups.map((g, k) => <td key={k}>{g ?? '—'}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
