'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';

/* Motion and small behaviours of the phone screens: reveal on scroll, count-up numbers,
   event image tilt, micromouse maze, header shadow, chips, tabs, copy and share buttons. */

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}
const DD = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];
function makeMaze(n: number, seed: number) {
  const r = rng(seed);
  const W: number[][] = [];
  for (let i = 0; i < n * n; i++) W.push([1, 1, 1, 1]);
  const seen = new Uint8Array(n * n);
  const st = [0];
  seen[0] = 1;
  while (st.length) {
    const c = st[st.length - 1];
    const x = c % n;
    const y = (c / n) | 0;
    const o: number[] = [];
    DD.forEach((d, i) => {
      const nx = x + d[0];
      const ny = y + d[1];
      if (nx >= 0 && ny >= 0 && nx < n && ny < n && !seen[ny * n + nx]) o.push(i);
    });
    if (!o.length) {
      st.pop();
      continue;
    }
    const i = o[(r() * o.length) | 0];
    const nc = (y + DD[i][1]) * n + x + DD[i][0];
    W[c][i] = 0;
    W[nc][(i + 2) % 4] = 0;
    seen[nc] = 1;
    st.push(nc);
  }
  for (let k = 0; k < (n * n) / 7; k++) {
    const c = (r() * n * n) | 0;
    const i = (r() * 4) | 0;
    const x = c % n;
    const y = (c / n) | 0;
    const nx = x + DD[i][0];
    const ny = y + DD[i][1];
    if (nx >= 0 && ny >= 0 && nx < n && ny < n) {
      W[c][i] = 0;
      W[ny * n + nx][(i + 2) % 4] = 0;
    }
  }
  return W;
}
function bfs(W: number[][], n: number, start: number, goals: number[]) {
  const prev = new Int32Array(n * n).fill(-1);
  const dist = new Int32Array(n * n).fill(-1);
  const order: number[] = [];
  const q = [start];
  dist[start] = 0;
  let end = -1;
  while (q.length) {
    const c = q.shift() as number;
    order.push(c);
    if (goals.includes(c)) {
      end = c;
      break;
    }
    const x = c % n;
    const y = (c / n) | 0;
    for (let i = 0; i < 4; i++) {
      if (W[c][i]) continue;
      const nc = (y + DD[i][1]) * n + (x + DD[i][0]);
      if (dist[nc] < 0) {
        dist[nc] = dist[c] + 1;
        prev[nc] = c;
        q.push(nc);
      }
    }
  }
  const path: number[] = [];
  for (let c = end; c >= 0; c = prev[c]) path.unshift(c);
  return { order, path };
}

type Mouse = { box: HTMLElement; start(): void; stop(): void; refit(): void };

function mouse(box: HTMLElement, RM: boolean): Mouse {
  const n = +(box.dataset.n || 10);
  const stat = box.nextElementSibling && box.nextElementSibling.classList.contains('mzs') ? box.nextElementSibling : null;
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-label', 'A micromouse exploring a maze, then racing the shortest path');
  cv.setAttribute('role', 'img');
  box.innerHTML = '';
  box.appendChild(cv);
  const ctx = cv.getContext('2d') as CanvasRenderingContext2D;
  let seed = +(box.dataset.seed || 3);
  let W: number[][];
  let res: { order: number[]; path: number[] };
  let t = 0;
  let phase = 0;
  let raf = 0;
  let run = false;
  const g = [(n / 2 - 1) * n + n / 2 - 1, (n / 2 - 1) * n + n / 2, (n / 2) * n + n / 2 - 1, (n / 2) * n + n / 2];
  const fit = () => {
    const w = box.clientWidth || 300;
    const d = Math.min(2, devicePixelRatio || 1);
    cv.width = w * d;
    cv.height = w * d;
  };
  const reset = () => {
    W = makeMaze(n, seed++);
    res = bfs(W, n, (n - 1) * n, g);
    t = 0;
    phase = 0;
  };
  function draw() {
    const S = cv.width;
    const s = (S - 24) / n;
    const o = 12;
    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(84,0,69,.55)';
    ctx.fillRect(o + (n / 2 - 1) * s, o + (n / 2 - 1) * s, 2 * s, 2 * s);
    const ex = phase === 0 ? Math.floor(t) : res.order.length;
    for (let i = 0; i < Math.min(ex, res.order.length); i++) {
      const c = res.order[i];
      ctx.fillStyle = `rgba(186,2,74,${phase ? 0.1 : 0.24})`;
      ctx.fillRect(o + (c % n) * s + 1, o + ((c / n) | 0) * s + 1, s - 2, s - 2);
    }
    ctx.strokeStyle = '#e9e6e8';
    ctx.lineWidth = Math.max(1.5, s * 0.07);
    ctx.lineCap = 'square';
    ctx.beginPath();
    for (let c = 0; c < n * n; c++) {
      const x = o + (c % n) * s;
      const y = o + ((c / n) | 0) * s;
      if (W[c][0]) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + s, y);
      }
      if (W[c][3]) {
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + s);
      }
    }
    ctx.moveTo(o, o + n * s);
    ctx.lineTo(o + n * s, o + n * s);
    ctx.lineTo(o + n * s, o);
    ctx.stroke();
    ctx.fillStyle = '#BA024A';
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) ctx.fillRect(o + i * s - 1.5, o + j * s - 1.5, 3, 3);
    let pos: number[];
    if (phase >= 1) {
      const k = phase === 1 ? Math.min(t, res.path.length - 1) : res.path.length - 1;
      ctx.strokeStyle = '#e0337a';
      ctx.lineWidth = s * 0.18;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i <= Math.floor(k); i++) {
        const c = res.path[i];
        const x = o + ((c % n) + 0.5) * s;
        const y = o + (((c / n) | 0) + 0.5) * s;
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      const a = res.path[Math.floor(k)];
      const b = res.path[Math.min(Math.floor(k) + 1, res.path.length - 1)];
      const f = k % 1;
      pos = [(a % n) + 0.5 + ((b % n) - (a % n)) * f, ((a / n) | 0) + 0.5 + (((b / n) | 0) - ((a / n) | 0)) * f];
      ctx.lineTo(o + pos[0] * s, o + pos[1] * s);
      ctx.stroke();
    } else {
      const c = res.order[Math.min(Math.floor(t), res.order.length - 1)];
      pos = [(c % n) + 0.5, ((c / n) | 0) + 0.5];
    }
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(o + pos[0] * s, o + pos[1] * s, s * 0.26, 0, 7);
    ctx.fill();
    ctx.fillStyle = '#BA024A';
    ctx.beginPath();
    ctx.arc(o + pos[0] * s, o + pos[1] * s, s * 0.12, 0, 7);
    ctx.fill();
    if (stat)
      stat.textContent =
        phase === 0
          ? `Exploring: ${Math.min(ex, res.order.length)} cells mapped`
          : phase === 1
            ? `Speed run: shortest path is ${res.path.length - 1} cells`
            : `Solved in ${res.path.length - 1} cells. New maze next.`;
  }
  function step() {
    if (!run) return;
    if (phase === 0) {
      t += 0.7;
      if (t >= res.order.length) {
        phase = 1;
        t = 0;
      }
    } else if (phase === 1) {
      t += 0.14;
      if (t >= res.path.length - 1) {
        phase = 2;
        t = 0;
      }
    } else {
      t += 1;
      if (t > 100) reset();
    }
    draw();
    raf = requestAnimationFrame(step);
  }
  fit();
  reset();
  if (RM) phase = 2;
  draw();
  return {
    box,
    start() {
      if (RM || run) return;
      run = true;
      raf = requestAnimationFrame(step);
    },
    stop() {
      run = false;
      cancelAnimationFrame(raf);
    },
    refit() {
      fit();
      draw();
    },
  };
}

export function MobileRuntime() {
  const anchor = useRef<HTMLDivElement>(null);

  // before the first paint of a client-side navigation: slide the screen in and arm the reveal styles
  useLayoutEffect(() => {
    const scr = anchor.current?.closest('.scr') as HTMLElement | null;
    if (!scr) return;
    scr.classList.add('js');
    let dir: string | null = null;
    try {
      dir = sessionStorage.getItem('ras-nav');
      sessionStorage.removeItem('ras-nav');
    } catch {}
    if (dir && !reduced()) scr.classList.add('in' + dir);
  }, []);

  useEffect(() => {
    const scr = anchor.current?.closest('.scr') as HTMLElement | null;
    if (!scr) return;
    const RM = reduced();
    const cleanups: Array<() => void> = [];

    // reveal on scroll
    const rio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on');
            rio.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    // Count-up numbers. The real value is kept in data-final and written back when the count ends,
    // when the page is hidden or left, and by a timer, so a number can never stay half-counted.
    const counters: Array<{ el: HTMLElement; final: string; to: number; suf: string; done: boolean }> = [];
    const finish = (c: (typeof counters)[number]) => {
      c.done = true;
      c.el.textContent = c.final;
    };
    const finishAll = () => counters.forEach(finish);
    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          cio.unobserve(e.target);
          const c = counters.find((x) => x.el === e.target);
          if (!c || c.done) return;
          const t0 = performance.now();
          const f = (now: number) => {
            if (c.done) return;
            const k = Math.max(0, Math.min(1, (now - t0) / 1100));
            if (k >= 1) return finish(c);
            c.el.textContent = Math.round(c.to * (1 - Math.pow(1 - k, 3))) + c.suf;
            requestAnimationFrame(f);
          };
          requestAnimationFrame(f);
          setTimeout(() => finish(c), 1400);
        }),
      { threshold: 0.5 },
    );
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') finishAll();
    };
    document.addEventListener('visibilitychange', onVisibility);
    addEventListener('pagehide', finishAll);
    cleanups.push(() => {
      finishAll();
      document.removeEventListener('visibilitychange', onVisibility);
      removeEventListener('pagehide', finishAll);
    });
    const sticky = '[style*="sticky"]';
    const els = [...scr.querySelectorAll('main > section, main > div:not(' + sticky + '), main > h2, .card, .row')].filter(
      (x) => !x.closest('.hero') && !x.closest(sticky),
    );
    const seen = new Set<Element>();
    els.forEach((x) => {
      if ([...seen].some((p) => p.contains(x) && p !== x && p.matches('.card,.row'))) return;
      seen.add(x);
    });
    let i = 0;
    seen.forEach((x) => {
      x.classList.remove('on');
      x.classList.add('rv');
      (x as HTMLElement).style.setProperty('--d', Math.min(i++, 3) * 0.03 + 's');
      rio.observe(x);
    });
    scr.querySelectorAll<HTMLElement>('b.d').forEach((b) => {
      const text = (b.dataset.final ?? b.textContent ?? '').trim();
      const m = /^(\d+)(\+?)$/.exec(text);
      if (!m || RM) return;
      const n = +m[1];
      if (n < 5) return;
      if (!m[2] && n >= 1900 && n <= 2100) return; // a year is not a count
      b.dataset.final = text;
      const c = { el: b, final: text, to: n, suf: m[2], done: false };
      counters.push(c);
      b.textContent = '0' + m[2];
      cio.observe(b);
    });
    cleanups.push(() => {
      rio.disconnect();
      cio.disconnect();
    });

    // hero entrance
    const hero = scr.querySelector('.hero');
    if (hero) {
      hero.classList.remove('go');
      void (hero as HTMLElement).offsetWidth;
      hero.classList.add('go');
    }

    // event images: wiggle when revealed and on tap, tilt on pointer
    const wio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting && !RM) {
            const w = e.target;
            w.classList.remove('wig');
            void (w as HTMLElement).offsetWidth;
            w.classList.add('wig');
          }
        }),
      { threshold: 0.6 },
    );
    scr.querySelectorAll<HTMLElement>('.fx').forEach((w) => {
      if (!RM) {
        w.addEventListener('pointermove', (e) => {
          const r = w.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          w.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
        });
        w.addEventListener('pointerleave', () => {
          w.style.transform = '';
        });
        w.addEventListener('pointerdown', () => {
          w.classList.remove('wig');
          void w.offsetWidth;
          w.classList.add('wig');
        });
      }
      wio.observe(w);
    });
    cleanups.push(() => wio.disconnect());

    // micromouse maze (runs only while visible)
    const mice = [...scr.querySelectorAll<HTMLElement>('.mz')].map((b) => mouse(b, RM));
    const mio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const m = mice.find((x) => x.box === e.target);
          if (!m) return;
          if (e.isIntersecting) m.start();
          else m.stop();
        }),
      { threshold: 0.15 },
    );
    mice.forEach((m) => mio.observe(m.box));
    const onResize = () => mice.forEach((m) => m.refit());
    addEventListener('resize', onResize);
    cleanups.push(() => {
      mio.disconnect();
      mice.forEach((m) => m.stop());
      removeEventListener('resize', onResize);
    });

    // live countdown on the next-event poster, when the event date is still ahead
    const cd = scr.querySelector<HTMLElement>('[data-countdown]');
    if (cd) {
      const target = new Date(cd.dataset.countdown as string).getTime();
      const boxes = cd.querySelectorAll('b');
      const tick = () => {
        const left = target - Date.now();
        if (!(left > 0) || boxes.length < 3) return;
        const pad = (v: number) => String(v).padStart(2, '0');
        boxes[0].textContent = pad(Math.floor(left / 864e5));
        boxes[1].textContent = pad(Math.floor((left % 864e5) / 36e5));
        boxes[2].textContent = pad(Math.floor((left % 36e5) / 6e4));
      };
      tick();
      const id = setInterval(tick, 30000);
      cleanups.push(() => clearInterval(id));
    }

    // section tabs on event pages: highlight the section on screen
    const tabs = [...scr.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Event sections"] a[href^="#"]')];
    if (tabs.length) {
      const targets = tabs.map((a) => document.getElementById(a.getAttribute('href')!.slice(1)));
      const mark = (i: number) =>
        tabs.forEach((a, j) => {
          a.style.borderBottom = j === i ? '3px solid #BA024A' : '';
          a.style.fontWeight = j === i ? '700' : '';
          a.style.color = j === i ? '' : '#bdb3b9';
        });
      let lockUntil = 0;
      tabs.forEach((a, i) => {
        a.addEventListener('click', () => {
          lockUntil = Date.now() + 1500;
          mark(i);
        });
      });
      const spy = () => {
        if (Date.now() < lockUntil) return;
        let cur = 0;
        targets.forEach((t, i) => {
          if (t && t.getBoundingClientRect().top <= 120) cur = i;
        });
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = tabs.length - 1;
        mark(cur);
      };
      window.addEventListener('scroll', spy, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', spy));
    }

    // app bar shadow once the page is scrolled
    const ab = scr.querySelector('.ab');
    const onScroll = () => ab?.classList.toggle('sh', window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));

    // taps: slide direction for the next screen, chips, segmented control, dead #links
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      const a = t.closest('a');
      if (a && a.getAttribute('href') === '#') {
        e.preventDefault();
        return;
      }
      if (a && a.getAttribute('href')?.startsWith('/')) {
        try {
          sessionStorage.setItem('ras-nav', a.closest('.tb') ? 'T' : /back/i.test(a.getAttribute('aria-label') || '') ? 'B' : 'F');
        } catch {}
      }
      // month strip: the tapped month becomes the active one (the page jumps to it through its #link)
      const mo = t.closest('a[data-month]') as HTMLElement | null;
      if (mo && mo.parentElement) {
        mo.parentElement.querySelectorAll<HTMLElement>('a[data-month]').forEach((x) => {
          x.style.background = '#121012';
          x.style.color = '#bdb3b9';
          x.querySelectorAll<HTMLElement>('i').forEach((d) => (d.style.background = '#ff5c96'));
        });
        mo.style.background = '#BA024A';
        mo.style.color = '#fff';
        mo.querySelectorAll<HTMLElement>('i').forEach((d) => (d.style.background = '#fff'));
      }
      // code blocks: the Copy button copies the code
      const btn = t.closest('button') as HTMLButtonElement | null;
      if (btn && (btn.textContent || '').trim() === 'Copy') {
        const code = btn.parentElement?.nextElementSibling?.textContent;
        if (code && navigator.clipboard) {
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = 'Copied';
            setTimeout(() => (btn.textContent = 'Copy'), 1500);
          });
        }
        return;
      }
      // share buttons
      if (btn && (btn.getAttribute('aria-label') || '').startsWith('Share')) {
        const data = { title: document.title, url: location.href };
        if (navigator.share) navigator.share(data).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(location.href);
        return;
      }
      const c = t.closest('.chip');
      if (c && c.parentElement) {
        c.parentElement.querySelectorAll('.chip').forEach((x) => x.classList.remove('on'));
        c.classList.add('on');
      }
      const b = t.closest('button') as HTMLElement | null;
      if (b && !c && !b.closest('summary')) {
        const r = b.closest('[style*="grid-template-columns:repeat(2"]');
        const first = r?.querySelector('button') as HTMLElement | null;
        if (r && r.querySelectorAll(':scope>button').length === 2 && r.parentElement?.closest('main') && first?.style.borderRadius === '9px') {
          r.querySelectorAll<HTMLElement>(':scope>button').forEach((x) => {
            x.style.background = 'none';
            x.style.boxShadow = 'none';
            x.style.color = '#bdb3b9';
          });
          b.style.background = '#2a2027';
          b.style.boxShadow = '0 1px 3px rgba(0,0,0,.08)';
          b.style.color = '#fff';
        }
      }
    };
    scr.addEventListener('click', onClick);
    cleanups.push(() => scr.removeEventListener('click', onClick));

    return () => {
      cleanups.forEach((f) => f());
    };
  }, []);

  return (
    <div ref={anchor} style={{ display: 'contents' }}>
    </div>
  );
}
