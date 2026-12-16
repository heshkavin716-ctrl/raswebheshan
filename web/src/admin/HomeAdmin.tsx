'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { type HomeSettings, type SectionKey, sectionLabels } from '@/lib/home';
import { publishHome, saveHomeDraft, uploadSponsorLogo, uploadStoryImage } from './actions';
import { Sortable, Switch } from './Sortable';

export type EventChoice = { slug: string; name: string; line: string };

/** Admin: what the home page shows. Changes save to a draft as you go; Publish makes them live. */
export function HomeAdmin({
  initial,
  events,
  hasDraft,
  canHome,
  canSponsors,
}: {
  initial: HomeSettings;
  events: EventChoice[];
  hasDraft: boolean;
  canHome: boolean;
  canSponsors: boolean;
}) {
  const [s, setS] = useState(initial);
  const [status, setStatus] = useState(hasDraft ? 'Draft not published yet' : '');
  const [bad, setBad] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const first = useRef(true);

  const save = useCallback((next: HomeSettings) => {
    clearTimeout(timer.current);
    setStatus('Saving…');
    timer.current = setTimeout(async () => {
      const r = await saveHomeDraft(next);
      setBad(!r.ok);
      setStatus(r.message ?? '');
    }, 700);
  }, []);
  useEffect(() => {
    if (first.current) return void (first.current = false);
    save(s);
  }, [s, save]);

  const publish = () =>
    start(async () => {
      clearTimeout(timer.current);
      const saved = await saveHomeDraft(s);
      if (!saved.ok) {
        setBad(true);
        return setStatus(saved.message);
      }
      const r = await publishHome();
      setBad(!r.ok);
      setStatus(r.message ?? '');
    });

  const upload = (fn: (fd: FormData) => Promise<{ ok: boolean; url?: string; message?: string }>, id: string, file: File | undefined, done: (url: string) => void) => {
    if (!file) return;
    const fd = new FormData();
    fd.set('file', file);
    fd.set('id', id);
    start(async () => {
      const r = await fn(fd);
      if (r.ok && r.url) done(r.url);
      else {
        setBad(true);
        setStatus(r.message ?? 'Upload failed.');
      }
    });
  };

  const setStory = (id: string, patch: Partial<HomeSettings['stories'][number]>) => setS({ ...s, stories: s.stories.map((x) => (x.id === id ? { ...x, ...patch } : x)) });

  return (
    <>
      <div className="ad-top">
        <div>
          <div className="ad-kick">Home page</div>
          <h1 className="ad-h1 ad-desk">What the home page shows</h1>
          <h1 className="ad-h1 ad-phone">Featured event</h1>
          <p className="ad-sub">Changes stay in draft until you press Publish. News always stays first.</p>
        </div>
        <div className="ad-actions">
          <span className="ad-saved" role="status" style={{ color: bad ? '#ff8fb3' : undefined }}>
            {status}
          </span>
          <Link href="/team-portal/preview" target="_blank" className="bo">
            Preview
          </Link>
          <button type="button" className="bc" onClick={publish} disabled={pending || !canHome}>
            Publish
          </button>
        </div>
      </div>

      <div className="ad-grid">
        <div style={{ display: 'grid', gap: 24 }}>
          <section className="ad-card">
            <h2>Featured event</h2>
            <p className="ad-note">Shows on the cover ribbon and in the Next up section.</p>
            {[{ slug: 'auto', name: 'Automatic: the next open event', line: 'Picks the soonest event with registration open' }, ...events].map((e) => (
              <label className="ad-radio" key={e.slug}>
                <input type="radio" name="featured" checked={s.featured === e.slug} disabled={!canHome} onChange={() => setS({ ...s, featured: e.slug })} />
                <i />
                <span>
                  <b>{e.name}</b>
                  <small>{e.line}</small>
                </span>
              </label>
            ))}
            <button type="button" className="bc ad-phone" style={{ width: '100%', justifyContent: 'center', marginTop: 28 }} onClick={publish} disabled={pending || !canHome}>
              Publish
            </button>
          </section>

          <section className="ad-card ad-desk">
            <h2>Sections</h2>
            <p className="ad-note">Turn sections on or off and drag to change the order.</p>
            <ul className="ad-list">
              <li className="ad-li">
                <span className="ad-fixed">Fixed</span>
                <span className="nm">Latest news</span>
                <Switch on onChange={() => {}} label="Latest news (always on)" disabled />
              </li>
            </ul>
            <Sortable
              items={s.sections.map((x) => ({ ...x, id: x.key }))}
              disabled={!canHome}
              onChange={(next) => setS({ ...s, sections: next.map(({ key, enabled }) => ({ key: key as SectionKey, enabled })) })}
              row={(it, grip) => (
                <>
                  <span style={{ width: 30 }}>{grip}</span>
                  <span className="nm">{sectionLabels[it.key as SectionKey]}</span>
                  <Switch
                    on={it.enabled}
                    disabled={!canHome}
                    label={sectionLabels[it.key as SectionKey]}
                    onChange={(v) => setS({ ...s, sections: s.sections.map((x) => (x.key === it.key ? { ...x, enabled: v } : x)) })}
                  />
                </>
              )}
            />
          </section>
        </div>

        <div style={{ display: 'grid', gap: 24 }} className="ad-desk">
          <section className="ad-card">
            <h2>Story bubbles</h2>
            <p className="ad-note">Drag to reorder. Each opens a story or a photo set.</p>
            <Sortable
              items={s.stories}
              disabled={!canHome}
              onChange={(stories) => setS({ ...s, stories })}
              row={(it, grip) => (
                <>
                  {grip}
                  <span className="ad-ring">
                    <img src={it.image} alt="" />
                  </span>
                  <button type="button" className="nm" style={{ background: 'none', border: 0, color: 'inherit', textAlign: 'left', font: 'inherit', cursor: 'pointer' }} onClick={() => setEditing(editing === it.id ? null : it.id)}>
                    {it.title}
                  </button>
                  <Switch on={it.enabled} disabled={!canHome} label={`Show ${it.title}`} onChange={(v) => setStory(it.id, { enabled: v })} />
                </>
              )}
            />
            {editing && s.stories.find((x) => x.id === editing) && (
              <div style={{ borderTop: '1px solid #2a1b24', marginTop: 8, paddingTop: 14 }}>
                {(() => {
                  const st = s.stories.find((x) => x.id === editing)!;
                  return (
                    <>
                      <label className="fm-lab" style={{ marginTop: 0 }}>
                        Title
                        <input className="fm-in" value={st.title} maxLength={30} onChange={(e) => setStory(st.id, { title: e.target.value })} />
                      </label>
                      <label className="fm-lab">
                        Opens (a page on this site, like /news/…, or an https link)
                        <input className="fm-in" value={st.href} onChange={(e) => setStory(st.id, { href: e.target.value })} />
                      </label>
                      <label className="ad-up" style={{ margin: 0 }}>
                        Change cover image
                        <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(e) => upload(uploadStoryImage, st.id, e.target.files?.[0], (url) => setStory(st.id, { image: url }))} />
                      </label>
                      <button type="button" className="ad-up" onClick={() => { setS({ ...s, stories: s.stories.filter((x) => x.id !== st.id) }); setEditing(null); }}>
                        Remove this story
                      </button>
                    </>
                  );
                })()}
              </div>
            )}
            <button
              type="button"
              className="ad-add"
              disabled={!canHome || s.stories.length >= 12}
              onClick={() => {
                const id = `story-${Date.now().toString(36)}`;
                setS({ ...s, stories: [...s.stories, { id, title: 'New story', image: '/img/m/logo.png', href: '/news', enabled: false }] });
                setEditing(id);
              }}
            >
              + Add a story
            </button>
          </section>

          <section className="ad-card" id="sponsors">
            <h2>Sponsors on the home page</h2>
            <p className="ad-note">Logos show exactly as uploaded: no recolouring, no redrawing.</p>
            <div className="ad-th">
              <span>Show</span>
              <span>Sponsor</span>
              <span>Logo file</span>
            </div>
            <Sortable
              items={s.sponsors}
              disabled={!canSponsors}
              onChange={(sponsors) => setS({ ...s, sponsors })}
              row={(it, grip) => (
                <div className="ad-sp" style={{ width: '100%', borderBottom: 0 }}>
                  <span className="sw">
                    <Switch on={it.enabled} disabled={!canSponsors} label={`Show ${it.name}`} onChange={(v) => setS({ ...s, sponsors: s.sponsors.map((x) => (x.id === it.id ? { ...x, enabled: v } : x)) })} />
                  </span>
                  {grip}
                  <span className="nm">{it.name}</span>
                  <span className={it.logo ? 'ad-have' : 'ad-need'}>{it.logo ? 'Logo file added' : 'Logo file needed'}</span>
                  <label className="ad-up" aria-disabled={!canSponsors}>
                    {it.logo ? 'Replace' : 'Upload'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      disabled={!canSponsors}
                      onChange={(e) => upload(uploadSponsorLogo, it.id, e.target.files?.[0], (url) => setS((cur) => ({ ...cur, sponsors: cur.sponsors.map((x) => (x.id === it.id ? { ...x, logo: url } : x)) })))}
                    />
                  </label>
                </div>
              )}
            />
            <p className="ad-foot">
              Order: drag the rows. Only sponsors switched on show in Backed by.
              <br />
              Prices never show on the site.
            </p>
          </section>
        </div>
      </div>
      <p className="ad-foot ad-phone" style={{ textAlign: 'center', marginTop: 24 }}>
        Sections and sponsors are on the desktop admin.
      </p>
    </>
  );
}
