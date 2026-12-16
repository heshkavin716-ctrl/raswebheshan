import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import data from '../../content/events.json';
import { chapterEmail } from '@/lib/site';
import { type EventItem, formatDate } from '@/lib/events';
import { homeStories } from '@/lib/news';
import {
  type HomeSettings,
  type SectionKey,
  boxesOf,
  eventDate,
  featuredEvent,
  kickerOf,
  latestEvents,
  leadOf,
  numeralOf,
  plateOf,
  posterOf,
  registerHref,
  seriesOf,
  statusOf,
} from '@/lib/home';
import { Countdown, HomeMotion } from './HomeMotion';

const logo = '/img/m/logo-white.png';
const tag = (tone: string) => (tone === 'open' ? 'tag cr' : tone === 'soon' ? 'tag am' : 'tag');
const delay = (s: number): CSSProperties => ({ animationDelay: `${s.toFixed(2)}s` });

const nav = [
  ['News', '/news'],
  ['Events', '/events'],
  ['Competitions', '/competitions/micromaze'],
  ['Academy', '/learn'],
  ['Projects', '/projects/network-hangman'],
  ['Partners', '/partners'],
  ['Team', '/about/team'],
] as const;

const contents = [
  ['I', 'Competitions', 'MicroMaze, Vertex and the rest of the shelf', '/competitions/micromaze'],
  ['II', 'Academy', 'Hands-on guides, starting with the VERTEX track', '/learn'],
  ['III', 'Projects', 'Builds like the Doomsday Hangman system', '/projects/network-hangman'],
  ['IV', 'Team', 'The people who run the chapter', '/about/team'],
] as const;

type Book = { name: string; type: string; tip: string; color: string; h: number; hp: number; href: string; lean?: boolean };
const books: Book[] = [
  { name: 'MicroMaze', type: 'Competition', tip: 'Micromouse competition', color: 'var(--cloth)', h: 330, hp: 283, href: '/competitions/micromaze' },
  { name: 'RobotNexus', type: 'Academy', tip: 'School robotics sessions', color: '#9c1150', h: 352, hp: 302, href: '/events/robotnexus-3' },
  { name: 'Vertex', type: 'Workshop', tip: 'IoT workshop and contest', color: 'var(--pl)', h: 300, hp: 258, href: '/events/vertex-26' },
  { name: 'Tracktion', type: 'Competition', tip: 'Tracktion', color: '#6b0f3a', h: 318, hp: 273, href: '/events/tracktion' },
  { name: 'TechTrek', type: 'Event', tip: 'Industry visits', color: '#3a1530', h: 310, hp: 266, href: '/events/techtrek-4' },
  { name: 'Join us', type: 'Members', tip: 'Become a member', color: '#2a0f22', h: 280, hp: 240, href: '/join', lean: true },
];
const bandNames = ['MicroMaze', 'RobotNexus', 'Vertex', 'Tracktion', 'TechTrek'];

const tabs: [string, string, ReactNode][] = [
  ['Home', '/', <path key="a" d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />],
  ['News', '/news', <path key="a" d="M5 5h11v14H6a1 1 0 0 1-1-1zM16 9h3v9a1 1 0 0 1-1 1h-2M8 9h5M8 13h5M8 16h3" />],
  [
    'Events',
    '/events',
    <g key="a">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </g>,
  ],
  ['Partners', '/partners', <path key="a" d="M3 12l4-4 4 3 3-3 7 5M7 8l-4 4 6 6 3-2 3 2 6-6" />],
  [
    'More',
    '/more',
    <g key="a">
      <circle cx="6" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="18" cy="12" r="1.5" />
    </g>,
  ],
];

export function Home({ settings, now = new Date() }: { settings: HomeSettings; now?: Date }) {
  const featured = featuredEvent(settings.featured, now);
  const stories = settings.stories.filter((s) => s.enabled);

  const sections: Record<SectionKey, () => ReactNode> = {
    nextup: () => <NextUp key="nextup" e={featured} now={now} />,
    events: () => <EventsIndex key="events" now={now} />,
    contents: () => (
      <section className="sec toc-sec" key="contents" id="contents">
        <div className="kick mono">Contents</div>
        <h2 className="h2 dms">Find your way in</h2>
        <div className="toc">
          {contents.map(([n, t, s, href]) => (
            <Link href={href} className="tr" key={t}>
              <span className="n">{n}</span>
              <span className="t">{t}</span>
              <span className="lead2" />
              <span className="s">{s}</span>
              <span className="a">→</span>
            </Link>
          ))}
        </div>
      </section>
    ),
    shelf: () => (
      <section className="sec shelfsec" key="shelf" id="shelf">
        <div>
          <div className="kick mono">The shelf</div>
          <h2 className="h2 dms">Pick a book</h2>
          <p className="lead">Every competition and the academy is its own book, with rules, results and photos inside.</p>
          <div style={{ marginTop: '28px' }}>
            <Link href="/events" className="bo">
              Browse the shelf <span className="arw">→</span>
            </Link>
          </div>
        </div>
        <div className="shelf">
          <div className="books">
            {books.map((b, i) => (
              <Link
                key={b.name}
                href={b.href}
                className={`sp cloth${b.lean ? ' lean' : ''}`}
                style={{ '--h': `${b.h}px`, '--hp': `${b.hp}px`, backgroundColor: b.color, animationDelay: b.lean ? '0.65s, 1.3s, 2.6s' : `${(0.15 + i * 0.1).toFixed(2)}s` } as CSSProperties}
                aria-label={`${b.name}: ${b.tip}`}
              >
                <span className="tip">{b.tip}</span>
                <img src={logo} alt="IEEE RAS of IIT logo" />
                <i className="bd a" />
                <i className="bd b" />
                <i className="bd" style={{ bottom: '46px' }} />
                <span className="tt dms">{b.name}</span>
                <span className="ty mono">{b.type}</span>
              </Link>
            ))}
          </div>
          <div className="board" />
        </div>
      </section>
    ),
    band: () => (
      <div className="mq" key="band" aria-hidden="true">
        <div className="mqt">
          {[...bandNames, ...bandNames].map((n, i) => (
            <span key={i} style={{ display: 'contents' }}>
              <span>{n}</span>
              <i />
            </span>
          ))}
        </div>
      </div>
    ),
    stats: () => (
      <section className="stats" key="stats" id="stats">
        {[
          { b: Number(data.followers).toLocaleString('en-US'), s: 'Instagram followers', count: true },
          { b: '15+', s: 'Events since 2023', count: true },
          { b: '2024', s: 'IEEE Sri Lanka Emerging Chapter Award', count: false },
        ].map((x, i) => (
          <div className="st rv" key={x.s} style={i ? delay(i * 0.12) : undefined}>
            <b data-count={x.count ? x.b : undefined}>{x.b}</b>
            <span>{x.s}</span>
          </div>
        ))}
      </section>
    ),
    backed: () => (
      <section className="endp" key="backed" id="backed">
        <div className="plateb">
          <div className="kick mono">Endpapers</div>
          <h2 className="ins">Backed by</h2>
          <div className="slots">
            {settings.sponsors
              .filter((s) => s.enabled)
              .map((s, i) => (
                <div className="slot" key={s.id} style={delay(0.1 + i * 0.08)}>
                  {s.logo ? (
                    <img className="logoimg" src={s.logo} alt={s.name} />
                  ) : (
                    <>
                      <b>{s.name}</b>
                      <span>Official logo here</span>
                    </>
                  )}
                </div>
              ))}
          </div>
          <div className="pw">
            <div>
              <h3 className="dms">Partner with us</h3>
              <p>Back our competitions, camps and school sessions.</p>
              <small>Packages are in the partner deck.</small>
            </div>
            <Link href="/partners" className="bc">
              See packages <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>
    ),
  };

  const news = homeStories();

  return (
    <div className="hc bk" data-home>
      <section className="hero cloth">
        <div className="spine">
          {['8%', '9.2%', '90.8%', '92%'].map((t) => (
            <i className="band" style={{ top: t }} key={t} />
          ))}
          <span className="vt mono">IEEE RAS of IIT · Vol. III</span>
        </div>
        <div className="coverwrap">
          <header className="nav">
            <Link href="/" className="brand">
              <img src={logo} alt="IEEE RAS of IIT" />
            </Link>
            <span className="sp1" />
            <nav className="links mono" aria-label="Main">
              {nav.map(([t, href]) => (
                <Link href={href} key={t}>
                  {t}
                </Link>
              ))}
            </nav>
            <Link href="/news" className="ib bell" aria-label="News, 3 new">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
              <i className="dot" />
            </Link>
            <Link href="/news" className="ib" aria-label="Search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
            </Link>
            <Link href="/join" className="bo join">
              Join
            </Link>
          </header>
          <div className="stories" aria-label="Stories">
            {stories.map((s, i) => (
              <Link href={s.href} className="story" style={delay(0.9 + i * 0.1)} key={s.id}>
                <span className="ring">
                  <img src={s.image} alt="" style={{ objectPosition: '50% 25%' }} />
                </span>
                <span className="lb mono">{s.title}</span>
              </Link>
            ))}
          </div>
          <div className="ribbon">
            <div className="rb" />
            <span className="rt mono">Next up · {featured.name}</span>
          </div>
          <div className="frame">
            {[{ left: '-8px', top: '-8px' }, { right: '-8px', top: '-8px' }, { left: '-8px', bottom: '-8px' }, { right: '-8px', bottom: '-8px' }].map((p, i) => (
              <i className="corner" style={p} key={i} />
            ))}
            <img className="mark" src={logo} alt="IEEE Robotics and Automation Society of IIT logo" />
            <h1 className="h1 dms">
              <span className="t-d">
                <span className="tl">
                  <span className="foil" style={{ animationDelay: '1s,2.2s' }}>Robotics &amp; Automation</span>
                </span>
                <span className="tl">
                  <span className="foil" style={{ animationDelay: '1.15s,2.5s' }}>Society</span>
                </span>
              </span>
              <span className="t-p">
                <span className="tl">
                  <span className="foil" style={{ animationDelay: '1s,2.2s' }}>Robotics &amp;</span>
                </span>
                <span className="tl">
                  <span className="foil" style={{ animationDelay: '1.1s,2.4s' }}>Automation</span>
                </span>
                <span className="tl">
                  <span className="foil" style={{ animationDelay: '1.2s,2.6s' }}>Society</span>
                </span>
              </span>
            </h1>
            <div className="of ins hrv" style={delay(1.35)}>of IIT</div>
            <p className="tagl hrv" style={delay(1.45)}>Build camps, national competitions and hands-on guides.</p>
            <div className="orn">
              <i />
              <b />
              <i />
            </div>
            <div className="vol mono">Volume III · 2026 · Colombo</div>
            <div className="cta">
              <a href="#next-up" className="bf">What’s next</a>
              <Link href="/learn" className="bo">
                Start learning <span className="arw">→</span>
              </Link>
            </div>
          </div>
          <div className="cue mono">
            Scroll<s />
          </div>
        </div>
      </section>

      <section className="sec" id="news">
        <div className="headrow">
          <div>
            <div className="kick mono">Latest news</div>
            <h2 className="h2 dms">From the newsroom</h2>
          </div>
          <Link href="/news" className="more">Newsroom →</Link>
        </div>
        <div className="pages">
          {news.map((s, i) => (
            <Link href={`/news/${s.slug}`} className="pg rv" style={delay(0.1 + i * 0.15)} key={s.slug}>
              <img src={s.home!.image} alt="" style={{ objectFit: s.home!.fit }} />
              <div className="meta">
                <span className={s.home!.hot ? 'tag cr' : 'tag'}>{s.home!.tag}</span>
                <span className="mono">{s.date}</span>
              </div>
              <h3 className="dms">{s.home!.title}</h3>
              <p>{s.home!.blurb}</p>
              <div className="fo">— {i + 1} —</div>
            </Link>
          ))}
        </div>
      </section>

      {settings.sections.filter((s) => s.enabled).map((s) => sections[s.key]())}

      <section className="back cloth" id="join">
        <img className="mk" src={logo} alt="IEEE RAS of IIT logo" />
        <div>
          <h2 className="dms">Join the chapter.</h2>
          <p>Students who want to build robots start here.</p>
          <div style={{ marginTop: '26px' }}>
            <Link href="/join" className="bf">Become a member</Link>
          </div>
        </div>
        <div className="bar">
          <div className="ln" />
          <span>RAS · IIT · 2026</span>
        </div>
      </section>
      <footer className="foot">
        <span>IEEE RAS of IIT · Informatics Institute of Technology, Colombo</span>
        <span>Chapter email: {chapterEmail}</span>
      </footer>
      <nav className="tabs" aria-label="Main">
        {tabs.map(([label, href, icon], i) => (
          <Link href={href} key={label} className={i === 0 ? 'on' : undefined} aria-current={i === 0 ? 'page' : undefined}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
            {label}
          </Link>
        ))}
      </nav>
      <HomeMotion />
    </div>
  );
}

function NextUp({ e, now }: { e: EventItem; now: Date }) {
  const st = statusOf(e, now);
  const { boxes, countdownTo } = boxesOf(e, now);
  const plate = plateOf(e);
  const series = seriesOf(e);
  return (
    <section className="sec nc" id="next-up">
      <div className="iv dms rv">{numeralOf(e)}</div>
      <div className="rv" style={delay(0.15)}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="live"><i />Next up</span>
          {st.label && <span className={tag(st.tone)}>{st.tone === 'open' ? 'Open' : st.label}</span>}
        </div>
        <h2 className="h2 dms">{e.name}</h2>
        <p className="lead">{leadOf(e)}</p>
        {countdownTo ? (
          <Countdown to={countdownTo} />
        ) : (
          <div className="boxes">
            {boxes.map((b) => (
              <div className="bx" key={b.s}>
                <b>{b.b}</b>
                <span>{b.s}</span>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', gap: '26px', alignItems: 'center', marginTop: '26px', flexWrap: 'wrap' }}>
          {e.status === 'registration-open' && (
            <Link href={registerHref(e)} className="bc">
              Register <span className="arw">→</span>
            </Link>
          )}
          <Link href={`/events/${e.slug}`} className="ul">What is {series}?</Link>
        </div>
      </div>
      <figure className="rv nfig" style={delay(0.3)}>
        <div className="plate">
          <img src={plate.src} alt={plate.alt} />
          <i className="pc a" />
          <i className="pc b" />
          <i className="pc c" />
          <i className="pc d" />
        </div>
        <figcaption className="cap">{plate.caption}</figcaption>
      </figure>
    </section>
  );
}

function EventsIndex({ now }: { now: Date }) {
  return (
    <section className="sec" id="events">
      <div className="headrow">
        <div>
          <div className="kick mono">Latest events</div>
          <h2 className="h2 dms">Index of events</h2>
        </div>
        <Link href="/events" className="more">All events →</Link>
      </div>
      <div className="evs">
        {latestEvents(3).map((e, i) => {
          const st = statusOf(e, now);
          const d = eventDate(e);
          return (
            <Link href={`/events/${e.slug}`} className="ev rv" style={delay(0.1 + i * 0.15)} key={e.slug}>
              <img src={posterOf(e)} alt={`${e.name} poster`} />
              {st.label && <span className={tag(st.tone)}>{st.label}</span>}
              <span className="num">No. {i + 1}</span>
              <span className="in">
                <span className="k mono">{kickerOf(e)}</span>
                <h3 className="dms">{e.name}</h3>
                <span className="d">{d ? formatDate(d) : 'Dates soon'}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
