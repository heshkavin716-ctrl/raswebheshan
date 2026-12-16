import Link from 'next/link';
import type { CSSProperties } from 'react';
import { type EventItem, formatDate, imageOf, whenOf } from '@/lib/events';
import { MobileRuntime } from './MobileRuntime';

/* An event page built from content/events.json, in the same layout as the Vertex'26 page.
   A field that the chapter did not state is left out. */

const box: CSSProperties = { background: '#121012', borderRadius: '12px', padding: '12px' };
const boxLabel: CSSProperties = { fontSize: '12px', color: '#a99ea5', fontWeight: 600 };
const tierLabel: CSSProperties = { fontSize: '12px', color: '#a99ea5', fontWeight: 700, letterSpacing: '.06em', margin: '12px 0 0' };
const partnerBox: CSSProperties = { flex: '0 0 110px', height: '56px', border: '1px solid rgba(255,255,255,.12)', borderRadius: '10px', display: 'grid', placeItems: 'center', fontSize: '12px', color: '#a99ea5', textAlign: 'center', padding: '0 6px' };
const h2: CSSProperties = { fontSize: '21px', color: '#ffffff', scrollMarginTop: '64px' };

const sessionLine = (s: string) => {
  const m = /^(\d{4}-\d{2}-\d{2})\s+(.*)$/.exec(s);
  return m ? { date: formatDate(m[1]), text: m[2] } : { date: '', text: s };
};

export function EventPage({ event: e }: { event: EventItem }) {
  const img = imageOf(e.images?.poster ?? e.image);
  const when = whenOf(e);
  const open = e.status === 'registration-open';
  const gallery = e.images?.gallery ?? [];
  const tiers: [string, string[]][] = Array.isArray(e.partners) ? [['', e.partners]] : e.partners ? Object.entries(e.partners) : [];
  const schedule = e.timeline
    ? Object.entries(e.timeline).map(([k, v]) => ({ date: formatDate(v), text: k }))
    : e.sessions?.map(sessionLine);
  const sections = [
    { id: 'overview', label: 'Overview', show: true },
    { id: 'results', label: 'Results', show: !!e.results?.length },
    { id: 'schedule', label: 'Schedule', show: !!schedule?.length },
    { id: 'sponsors', label: 'Sponsors', show: tiers.length > 0 },
    { id: 'photos', label: 'Photos', show: gallery.length > 0 },
  ].filter((s) => s.show);
  const infos = [
    when && { k: open ? 'Registration' : 'When', v: when },
    e.registration_opened && { k: 'Opened', v: formatDate(e.registration_opened) },
    e.venue && { k: 'Where', v: e.venue },
    e.time && { k: 'Time', v: e.time },
    e.audience && { k: 'Open to', v: e.audience },
    e.participants && { k: 'Took part', v: e.participants },
  ].filter(Boolean) as { k: string; v: string }[];
  const title = Array.isArray(e.partners) ? null : e.partners?.Title?.[0];

  return (
    <div className="scr" data-screen="EventPage">
      <main style={{ flex: '1' }}>
        <div style={{ position: 'relative' }}>
          {img ? (
            <img src={img} alt={`${e.name} poster`} style={{ width: '100%', height: '300px', objectFit: 'cover', objectPosition: '50% 12%', display: 'block' }} />
          ) : (
            <div style={{ height: '300px', background: 'linear-gradient(to top,#BA024A,#540045)', display: 'grid', placeItems: 'center' }}>
              <b className="d" style={{ fontSize: '34px', color: '#fff' }}>{e.name}</b>
            </div>
          )}
          <div style={{ position: 'absolute', left: '0', right: '0', top: '0', display: 'flex', justifyContent: 'space-between', padding: '10px 12px' }}>
            <Link href="/events" className="ib" aria-label="Back to events" style={{ background: '#161616' }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <button type="button" className="ib" aria-label="Share event" style={{ background: '#161616' }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6" />
              </svg>
            </button>
          </div>
        </div>
        <section style={{ padding: '18px 20px 0' }}>
          <span className="pill" style={open ? { background: '#BA024A', color: '#fff' } : { background: 'rgba(255,255,255,.1)', color: '#e9e6e8' }}>
            {open ? 'Registration open' : 'Done'}
          </span>
          <h1 className="d" style={{ fontSize: '34px', color: '#ffffff', margin: '12px 0 6px' }}>{e.name}</h1>
          {title ? (
            <div style={{ fontSize: '14.5px', color: '#f07aa8', fontWeight: 600 }}>{`Title partner: ${title}`}</div>
          ) : e.type ? (
            <div style={{ fontSize: '14.5px', color: '#f07aa8', fontWeight: 600 }}>{e.type}</div>
          ) : null}
          {infos.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '10px', marginTop: '16px' }}>
              {infos.map((i) => (
                <div key={i.k} style={box}>
                  <div style={boxLabel}>{i.k}</div>
                  <b style={{ fontSize: '15px' }}>{i.v}</b>
                </div>
              ))}
            </div>
          )}
        </section>
        <nav aria-label="Event sections" style={{ position: 'sticky', top: '0', zIndex: 2, background: '#161616', display: 'flex', gap: '4px', overflowX: 'auto', padding: '14px 20px 0', borderBottom: '1px solid rgba(255,255,255,.12)', fontSize: '14.5px', marginTop: '16px' }}>
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} style={i === 0 ? { padding: '10px 6px', borderBottom: '3px solid #BA024A', fontWeight: 700, flex: 'none' } : { padding: '10px 6px', color: '#bdb3b9', flex: 'none' }}>
              {s.label}
            </a>
          ))}
        </nav>
        <section id="overview" style={{ padding: '18px 20px 0', scrollMarginTop: '64px' }}>
          <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '0', color: '#e6dfe3' }}>
            {e.summary ?? e.type}
            {e.note ? ` ${e.note}.` : ''}
          </p>
          {e.results && e.results.length > 0 && (
            <>
              <h2 id="results" className="d" style={{ ...h2, margin: '22px 0 12px' }}>Results</h2>
              {e.results.map((r) => (
                <div key={r} className="card" style={{ padding: '12px 14px', marginTop: '10px', fontSize: '15px', fontWeight: 600 }}>
                  {r}
                </div>
              ))}
            </>
          )}
          {schedule && schedule.length > 0 && (
            <>
              <h2 id="schedule" className="d" style={{ ...h2, margin: '22px 0 12px' }}>Schedule</h2>
              <ol style={{ listStyle: 'none', margin: '0', padding: '0', borderLeft: '2px solid rgba(255,255,255,.12)', marginLeft: '6px' }}>
                {schedule.map((s, i) => (
                  <li key={s.text + i} style={{ padding: i === schedule.length - 1 ? '0 0 4px 18px' : '0 0 16px 18px', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '-7px', top: '3px', width: '12px', height: '12px', borderRadius: '6px', ...(i === 0 ? { background: '#BA024A' } : { background: '#161616', border: '2px solid #BA024A', boxSizing: 'border-box' }) }} />
                    <b style={{ fontSize: '15px' }}>{s.text}</b>
                    {s.date && <div style={{ fontSize: '13.5px', color: '#a99ea5' }}>{s.date}</div>}
                  </li>
                ))}
              </ol>
            </>
          )}
          {tiers.length > 0 && (
            <>
              <h2 id="sponsors" className="d" style={{ ...h2, margin: '26px 0 4px' }}>Backed by</h2>
              {tiers.map(([tier, names]) => (
                <div key={tier || 'all'}>
                  {tier && <div style={tierLabel}>{tier.toUpperCase()}</div>}
                  <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', margin: '0 -20px', padding: '10px 20px 4px' }}>
                    {names.map((n) => (
                      <Link key={n} href="/partners" style={partnerBox}>{n}</Link>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
          {gallery.length > 0 && (
            <>
              <h2 id="photos" className="d" style={{ ...h2, margin: '26px 0 12px' }}>Photos</h2>
              <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', margin: '0 -20px', padding: '0 20px 4px' }}>
                {gallery.map((g, i) => (
                  <img key={g} src={g} alt={`${e.name} photo ${i + 1}`} loading="lazy" style={{ flex: '0 0 260px', height: '170px', objectFit: 'cover', borderRadius: '14px', display: 'block' }} />
                ))}
              </div>
            </>
          )}
        </section>
        <div style={{ height: '24px' }} />
      </main>
      <div style={{ position: 'sticky', bottom: '0', zIndex: 3, background: '#161616', borderTop: '1px solid rgba(255,255,255,.12)', padding: '10px 16px 22px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <div style={{ flex: '1' }}>
          <b style={{ display: 'block', fontSize: '15px' }}>{open ? 'Registration open' : when ? `Held ${e.date ? 'on ' : ''}${when}` : e.name}</b>
        </div>
        {open && e.slug === 'techtrek-4' ? (
          <Link href="/events/techtrek-4/register" className="btn" style={{ flex: '1.4' }}>Register</Link>
        ) : (
          <Link href="/links" className="btn" style={{ flex: '1.4' }}>Get updates</Link>
        )}
      </div>
      <MobileRuntime />
    </div>
  );
}
