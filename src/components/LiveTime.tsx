'use client';
import { useEffect, useState } from 'react';

export function LiveTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, [timeZone]);
  return <time className="tabular">{now || '--:--'}</time>;
}
