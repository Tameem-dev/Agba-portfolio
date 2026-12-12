import { useMemo, useState } from 'react';
import styles from '../Playground.module.css';

const SAMPLE_JSON = '{"user":{"id":42,"name":"Ada","roles":["admin","editor"]},"active":true,"lastLogin":"2026-12-12T09:30:00Z"}';

// A sample token signed with a dummy secret — for demonstration only
const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQyIiwibmFtZSI6IkFkYSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2NTUzMDAwMCwiZXhwIjoxOTI0OTkyMDAwfQ.signature-not-verified';

function b64urlDecode(part) {
  const pad = part.length % 4 === 0 ? '' : '='.repeat(4 - (part.length % 4));
  const b64 = (part + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function JsonTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState(2);

  const out = useMemo(() => {
    if (!input.trim()) return { ok: false, text: '', msg: 'Paste JSON to validate and format it.' };
    try {
      const parsed = JSON.parse(input);
      const keys = (function count(v) {
        if (Array.isArray(v)) return v.reduce((n, x) => n + count(x), 0);
        if (v && typeof v === 'object') return Object.keys(v).length + Object.values(v).reduce((n, x) => n + count(x), 0);
        return 0;
      })(parsed);
      return { ok: true, text: JSON.stringify(parsed, null, indent), msg: `Valid JSON — ${keys} keys, ${new Blob([input]).size} bytes` };
    } catch (err) {
      return { ok: false, text: '', msg: `Invalid JSON: ${err.message}` };
    }
  }, [input, indent]);

  return (
    <div className={styles.workspace}>
      <div className={styles.pane}>
        <div className={styles.paneBar}><span>Input</span></div>
        <textarea className={styles.editor} value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} aria-label="JSON input" />
      </div>
      <div className={styles.pane}>
        <div className={styles.paneBar}>
          <span className={out.ok ? styles.ok : styles.bad}>{out.msg}</span>
          <span className={styles.segment}>
            <button type="button" className={indent === 2 ? styles.segActive : ''} onClick={() => setIndent(2)}>Pretty</button>
            <button type="button" className={indent === 0 ? styles.segActive : ''} onClick={() => setIndent(0)}>Minify</button>
          </span>
        </div>
        <div className={styles.console}>
          <pre className={styles.line}>{out.text}</pre>
        </div>
      </div>
    </div>
  );
}

function JwtTool() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const decoded = useMemo(() => {
    const parts = token.trim().split('.');
    if (parts.length !== 3) return { error: 'A JWT has three parts separated by dots: header.payload.signature' };
    try {
      const header = JSON.parse(b64urlDecode(parts[0]));
      const payload = JSON.parse(b64urlDecode(parts[1]));
      const now = Date.now() / 1000;
      let expiry = 'No expiry (exp) claim';
      if (typeof payload.exp === 'number') {
        const when = new Date(payload.exp * 1000).toLocaleString();
        expiry = payload.exp < now ? `Expired on ${when}` : `Valid until ${when}`;
      }
      return { header, payload, expiry, expired: payload.exp && payload.exp < now };
    } catch {
      return { error: 'Could not decode — check that the token was copied completely.' };
    }
  }, [token]);

  return (
    <div className={styles.workspace}>
      <div className={styles.pane}>
        <div className={styles.paneBar}><span>Encoded token</span></div>
        <textarea className={`${styles.editor} ${styles.breakAll}`} value={token} onChange={(e) => setToken(e.target.value)} spellCheck={false} aria-label="JWT" />
        <p className={styles.hint}>Decoded locally — nothing is sent anywhere. Signatures are not verified; never trust an unverified token on a server.</p>
      </div>
      <div className={styles.pane}>
        <div className={styles.paneBar}>
          <span>Decoded</span>
          {!decoded.error && <span className={decoded.expired ? styles.bad : styles.ok}>{decoded.expiry}</span>}
        </div>
        <div className={styles.console}>
          {decoded.error ? (
            <p className={styles.line_error}>{decoded.error}</p>
          ) : (
            <>
              <p className={styles.kvLabel}>Header</p>
              <pre className={styles.line}>{JSON.stringify(decoded.header, null, 2)}</pre>
              <p className={styles.kvLabel}>Payload</p>
              <pre className={styles.line}>{JSON.stringify(decoded.payload, null, 2)}</pre>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DataTools() {
  const [mode, setMode] = useState('json');
  return (
    <div className={styles.stack}>
      <span className={styles.segment} role="tablist" aria-label="Data tool">
        <button type="button" role="tab" aria-selected={mode === 'json'} className={mode === 'json' ? styles.segActive : ''} onClick={() => setMode('json')}>JSON formatter</button>
        <button type="button" role="tab" aria-selected={mode === 'jwt'} className={mode === 'jwt' ? styles.segActive : ''} onClick={() => setMode('jwt')}>JWT decoder</button>
      </span>
      {mode === 'json' ? <JsonTool /> : <JwtTool />}
    </div>
  );
}
