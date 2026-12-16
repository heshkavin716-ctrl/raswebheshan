import Link from 'next/link';
import { getEvent } from '@/lib/events';
import type { Story } from '@/lib/news';
import { MobileRuntime } from './MobileRuntime';
import { TabBar } from './TabBar';

/* A news story in the same layout as the MicroMaze 3.0 article. Authors and the body stay as visible
   placeholders until the media team writes them. */
export function NewsArticle({ story: s }: { story: Story }) {
  const event = s.event ? getEvent(s.event) : undefined;
  return (
    <div className="scr" data-screen="Article">
      <header className="ab">
        <Link href="/news" className="ib" aria-label="Back to news">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span style={{ flex: '1', fontSize: '14px', color: '#bdb3b9' }}>{`News · ${s.category}`}</span>
        <button type="button" className="ib" aria-label="Share story">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
        </button>
      </header>
      <main style={{ flex: '1' }}>
        <article>
          <div style={{ padding: '18px 20px 0' }}>
            <h1 className="d" style={{ fontSize: '31px', color: '#ffffff', margin: '0 0 12px' }}>{s.title}</h1>
            <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.5', color: '#cdc4c9' }}>{s.summary}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '16px', fontSize: '13px', color: '#bdb3b9' }}>
              <span style={{ width: '36px', height: '36px', borderRadius: '18px', background: '#2a2027', display: 'grid', placeItems: 'center', fontWeight: 700, color: '#f07aa8' }}>[A]</span>
              <span>
                <b style={{ color: '#f2eef0' }}>[Author name]</b>
                {' · Writer'}
                <br />
                {s.date}
              </span>
            </div>
          </div>
          <figure style={{ margin: '18px 0 0' }}>
            {s.image ? (
              <img src={s.image} alt={s.title} style={{ width: '100%', height: '250px', objectFit: 'cover', objectPosition: '50% 15%', display: 'block' }} />
            ) : (
              <div style={{ height: '250px', background: 'linear-gradient(to top,#BA024A,#540045)', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: '28px' }}>{s.badge}</div>
            )}
            <figcaption style={{ padding: '8px 20px 0', fontSize: '12.5px', color: '#a99ea5' }}>[Photo caption] · Photo: [Media team]</figcaption>
          </figure>
          <div style={{ padding: '16px 20px 0', fontSize: '17px', lineHeight: '1.7', color: '#ece6e9' }}>
            <p style={{ margin: '0 0 16px' }}>[Opening paragraph of the story.]</p>
          </div>
        </article>
        <section style={{ margin: '24px 20px 0', padding: '16px', borderRadius: '16px', background: '#121012' }}>
          <span className="l">Related</span>
          {event && (
            <Link href={`/events/${event.slug}`} className="row" style={{ border: '0' }}>
              <b style={{ flex: '1', fontSize: '15px' }}>{`${event.name} event page`}</b>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#8f848b' }}>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
          <Link href="/news" className="row" style={{ border: '0' }}>
            <b style={{ flex: '1', fontSize: '15px' }}>More stories in the newsroom</b>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#8f848b' }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </section>
        <div style={{ padding: '16px 20px 24px' }}>
          <Link href="/join" className="btn">Join RAS</Link>
        </div>
      </main>
      <TabBar active={4} />
      <MobileRuntime />
    </div>
  );
}
