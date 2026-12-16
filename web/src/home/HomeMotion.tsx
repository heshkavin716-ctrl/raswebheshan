'use client';

import { useEffect, useRef, useState } from 'react';

/* Motion of the hardcover home page: sections rise as they scroll into view (once), the shelf
   fills in, the stats count up from 0 and the next event counts down. With reduced motion
   nothing is armed, so everything shows in its end state. */
export function HomeMotion() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const bk = ref.current?.closest('.bk') as HTMLElement | null;
    if (!bk || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = [...bk.querySelectorAll<HTMLElement>('.rv, .sp, .slot')];
    const counters = [...bk.querySelectorAll<HTMLElement>('[data-count]')];
    const finals = new Map(counters.map((c) => [c, c.dataset.count ?? c.textContent ?? '']));
    const finish = () => counters.forEach((c) => (c.textContent = finals.get(c) ?? ''));
    counters.forEach((c) => (c.textContent = '0'));
    bk.classList.add('armed');

    const count = (el: HTMLElement) => {
      const final = finals.get(el) ?? '';
      const m = /^([\d,]+)(\+?)$/.exec(final);
      if (!m) return;
      const to = Number(m[1].replace(/,/g, ''));
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / 1400);
        if (k >= 1) return void (el.textContent = final);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US') + m[2];
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      setTimeout(() => (el.textContent = final), 1700);
    };

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add('in');
          if (el.querySelector('[data-count]')) el.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
          io.unobserve(el);
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    targets.forEach((t) => io.observe(t));
    const onHide = () => document.visibilityState === 'hidden' && finish();
    document.addEventListener('visibilitychange', onHide);
    addEventListener('pagehide', finish);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      removeEventListener('pagehide', finish);
      finish();
      bk.classList.remove('armed');
    };
  }, []);
  return <span ref={ref} hidden />;
}

/** Live countdown boxes for an event that has a start date. */
export function Countdown({ to }: { to: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(to).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [to]);
  const pad = (n: number) => String(n).padStart(2, '0');
  const v = left === null ? ['--', '--', '--'] : [pad(Math.floor(left / 864e5)), pad(Math.floor((left % 864e5) / 36e5)), pad(Math.floor((left % 36e5) / 6e4))];
  return (
    <div className="boxes" aria-label="Time to go">
      {['Days', 'Hours', 'Minutes'].map((s, i) => (
        <div className="bx" key={s}>
          <b>{v[i]}</b>
          <span>{s}</span>
        </div>
      ))}
    </div>
  );
}
