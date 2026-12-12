import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

/** Live local time in Lagos — useful to anyone scheduling across time zones. */
export default function LagosClock({ className, seconds = true }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const text = fmt.format(now);
  return (
    <time className={className} dateTime={now.toISOString()}>
      {seconds ? text : text.slice(0, 5)} WAT
    </time>
  );
}
