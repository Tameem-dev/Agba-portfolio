import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import styles from '../Playground.module.css';

const PRESETS = [
  { label: 'GET a todo', method: 'GET', url: 'https://jsonplaceholder.typicode.com/todos/1', body: '' },
  { label: 'GET users', method: 'GET', url: 'https://jsonplaceholder.typicode.com/users?_limit=3', body: '' },
  {
    label: 'POST a new post',
    method: 'POST',
    url: 'https://jsonplaceholder.typicode.com/posts',
    body: JSON.stringify({ title: 'Hello from Agba Dev', body: 'Testing an API', userId: 1 }, null, 2),
  },
  { label: 'GET GitHub profile', method: 'GET', url: 'https://api.github.com/users/Tameem-dev', body: '' },
];

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

function statusTone(status) {
  if (status >= 200 && status < 300) return styles.ok;
  if (status >= 400) return styles.bad;
  return styles.warn;
}

export default function ApiClient() {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState(PRESETS[0].url);
  const [body, setBody] = useState('');
  const [res, setRes] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('body');

  const send = async (e) => {
    e?.preventDefault();
    setError('');
    setRes(null);
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch {
      setError('Enter a full URL starting with https://');
      return;
    }
    if (body && method !== 'GET') {
      try {
        JSON.parse(body);
      } catch (err) {
        setError(`Request body isn't valid JSON: ${err.message}`);
        return;
      }
    }
    setLoading(true);
    const t0 = performance.now();
    try {
      const r = await fetch(parsedUrl, {
        method,
        headers: body && method !== 'GET' ? { 'Content-Type': 'application/json' } : undefined,
        body: method !== 'GET' && body ? body : undefined,
      });
      const ms = performance.now() - t0;
      const text = await r.text();
      let pretty = text;
      try {
        pretty = JSON.stringify(JSON.parse(text), null, 2);
      } catch { /* not JSON — show raw */ }
      const headers = [...r.headers.entries()];
      setRes({ status: r.status, statusText: r.statusText, ms, size: new Blob([text]).size, body: pretty, headers });
    } catch {
      setError('The request was blocked or failed. The API may not allow browser requests (CORS), or the network is offline.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.stack}>
      <div className={styles.chipsRow}>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className={styles.chip}
            onClick={() => {
              setMethod(p.method);
              setUrl(p.url);
              setBody(p.body);
              setRes(null);
              setError('');
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <form className={styles.requestBar} onSubmit={send}>
        <select className={`${styles.select} ${styles.method}`} value={method} onChange={(e) => setMethod(e.target.value)} aria-label="HTTP method">
          {METHODS.map((m) => <option key={m}>{m}</option>)}
        </select>
        <input
          className={styles.urlInput}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-label="Request URL"
          spellCheck={false}
          inputMode="url"
        />
        <button type="submit" className={styles.runBtn} disabled={loading}>
          <FiSend aria-hidden="true" /> {loading ? 'Sending…' : 'Send'}
        </button>
      </form>

      <div className={styles.workspace}>
        <div className={styles.pane}>
          <div className={styles.paneBar}><span>Request body (JSON)</span></div>
          <textarea
            className={styles.editor}
            spellCheck={false}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={method === 'GET' ? 'GET requests have no body.' : '{ "key": "value" }'}
            disabled={method === 'GET'}
            aria-label="Request body"
          />
        </div>

        <div className={styles.pane}>
          <div className={styles.paneBar}>
            <span className={styles.segment} role="tablist" aria-label="Response view">
              <button type="button" role="tab" aria-selected={view === 'body'} className={view === 'body' ? styles.segActive : ''} onClick={() => setView('body')}>Body</button>
              <button type="button" role="tab" aria-selected={view === 'headers'} className={view === 'headers' ? styles.segActive : ''} onClick={() => setView('headers')}>Headers</button>
            </span>
            {res && (
              <span className={styles.resMeta}>
                <span className={statusTone(res.status)}>{res.status} {res.statusText}</span>
                <span>{res.ms.toFixed(0)} ms</span>
                <span>{(res.size / 1024).toFixed(1)} KB</span>
              </span>
            )}
          </div>
          <div className={styles.console}>
            {error && <p className={styles.line_error}>{error}</p>}
            {!res && !error && <p className={styles.consoleEmpty}>Pick a preset or enter a URL, then press Send.</p>}
            {res && view === 'body' && <pre className={styles.line}>{res.body || '(empty body)'}</pre>}
            {res && view === 'headers' && (
              <dl className={styles.kv}>
                {res.headers.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
