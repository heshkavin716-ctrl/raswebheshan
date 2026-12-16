'use client';

import Link from 'next/link';
import { useEffect, useSyncExternalStore } from 'react';
import { practicals } from './practicals';

const KEY = 'ras-practical';

/* Remembers, on this device only, the last practical the visitor opened. */
export function TrackPractical({ n }: { n: number }) {
  useEffect(() => {
    try {
      localStorage.setItem(KEY, String(n));
    } catch {}
  }, [n]);
  return null;
}

/* "Pick up where you left off": shown only after the visitor has opened a practical. */
const subscribe = (cb: () => void) => {
  addEventListener('storage', cb);
  return () => removeEventListener('storage', cb);
};
const read = () => {
  try {
    const v = Number(localStorage.getItem(KEY));
    return v >= 1 && v <= practicals.length ? v : 0;
  } catch {
    return 0;
  }
};

export function ResumeCard() {
  const n = useSyncExternalStore(subscribe, read, () => 0);
  const p = practicals[n - 1];
  if (!p) return null;
  return (
    <section style={{ margin: '18px 20px 0', padding: '16px', borderRadius: '16px', background: '#540045', color: '#fff' }}>
      <div style={{ fontSize: '11.5px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 700, color: '#ffb3cf' }}>Pick up where you left off</div>
      <b style={{ display: 'block', fontSize: '18px', marginTop: '8px' }}>{"VERTEX'26 IoT workshop"}</b>
      <div style={{ fontSize: '13px', color: '#e9d3df', marginTop: '4px' }}>{`Practical ${n} of ${practicals.length} · ${p.title}`}</div>
      <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,.2)', marginTop: '12px' }}>
        <div style={{ width: `${((n - 1) / practicals.length) * 100}%`, height: '6px', borderRadius: '3px', background: '#ff8fb8' }} />
      </div>
      <Link href={p.href} className="btn" style={{ marginTop: '14px', minHeight: '46px', background: '#161616', color: '#f07aa8' }}>
        Continue
      </Link>
    </section>
  );
}
