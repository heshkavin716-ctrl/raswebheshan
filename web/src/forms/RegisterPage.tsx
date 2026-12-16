import Link from 'next/link';
import { type EventItem, formatDate, whenOf } from '@/lib/events';
import { type FormConfig, formState } from '@/lib/forms';
import { plateOf, statusOf } from '@/lib/home';
import { chapterEmail } from '@/lib/site';
import { RegisterForm } from './RegisterForm';

const logo = '/img/m/logo-white.png';
const nav = [
  ['News', '/news'],
  ['Events', '/events'],
  ['Competitions', '/competitions/micromaze'],
  ['Academy', '/learn'],
  ['Projects', '/projects/network-hangman'],
  ['Partners', '/partners'],
  ['Team', '/about/team'],
] as const;

export function HcNav() {
  return (
    <header className="hn cloth">
      <Link href="/" className="hn-brand">
        <img src={logo} alt="IEEE RAS of IIT" />
      </Link>
      <nav className="hn-links mono" aria-label="Main">
        {nav.map(([t, h]) => (
          <Link href={h} key={t}>
            {t}
          </Link>
        ))}
      </nav>
      <Link href="/join" className="bo hn-join">
        Join
      </Link>
    </header>
  );
}

/** The register page: the event on the cover (left), the form or the Google Form card on the page (right). */
export function RegisterPage({ form, event }: { form: FormConfig; event?: EventItem }) {
  const fs = formState(form);
  const isJoin = form.slug === 'join';
  const st = event ? statusOf(event) : null;
  const pill = isJoin ? (fs.state === 'open' ? 'Open to join' : fs.label) : fs.state === 'open' ? 'Registration open' : st?.label || fs.label;
  const plate = event ? plateOf(event) : null;
  const when = event ? whenOf(event) : null;
  const who = event?.audience ? (/member/i.test(event.audience) ? 'IEEE RAS members' : event.audience) : null;
  const rows: [string, string][] = [];
  if (!isJoin) {
    if (who) rows.push(['Who', who]);
    rows.push(['Dates', when ?? 'Soon']);
    if (form.teamMax > 0) rows.push(['Team size', `${form.teamMin} to ${form.teamMax - 0}`]);
    if (event?.registration_opened) rows.push(['Opened', formatDate(event.registration_opened)]);
  }
  const title = isJoin ? 'Join the chapter' : `Register for ${form.title}`;

  return (
    <div className="hc bk rg">
      <HcNav />
      <div className="rg-body">
        <aside className="rg-cover cloth">
          <div className="rg-frame">
            <Link href={isJoin ? '/' : `/events/${form.slug}`} className="rg-back">
              <span className="arw">←</span> Back to {isJoin ? 'home' : form.title}
            </Link>
            {plate && (
              <div className="rg-plate">
                <img src={plate.src} alt={plate.alt} />
              </div>
            )}
            <span className={`rg-pill${fs.state === 'open' ? '' : ' off'}`}>{pill}</span>
            <h1 className="dms rg-event">{isJoin ? 'IEEE RAS of IIT' : form.title}</h1>
            {isJoin && <p className="rg-note">Students who want to build robots start here.</p>}
            <dl className="rg-leaders">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <i />
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="rg-note">Questions? Write to {chapterEmail}.</p>
          </div>
        </aside>
        <main className="rg-page">
          {form.source === 'google' ? (
            <GoogleCard form={form} open={fs.state === 'open'} state={fs.label} title={title} />
          ) : fs.state === 'open' ? (
            <RegisterForm form={form} title={title} />
          ) : (
            <section className="rg-card">
              <div className="kick mono">Registration</div>
              <h2 className="dms rg-h">{fs.state === 'soon' ? 'Registration has not opened yet.' : 'Registration is closed.'}</h2>
              <p className="rg-sub">
                {fs.state === 'soon' && form.opensAt ? `It opens on ${formatDate(form.opensAt)}.` : 'Follow the chapter for the next event.'}
              </p>
              <Link href="/events" className="bc">
                See events <span className="arw">→</span>
              </Link>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function GoogleCard({ form, open, state, title }: { form: FormConfig; open: boolean; state: string; title: string }) {
  const ready = open && !!form.googleUrl;
  return (
    <section className="rg-google">
      <div className="kick mono">Registration</div>
      <h1 className="dms rg-title">{title}</h1>
      <div className="rg-gcard">
        <h2 className="dms">This event uses a Google Form.</h2>
        <p>
          It opens in a new tab and takes about two minutes. <span className="rg-gx">Your answers go to the event team, not to this site.</span>
        </p>
        {ready ? (
          <a href={form.googleUrl} target="_blank" rel="noopener" className="bc">
            Open the form <span className="arw">↗</span>
          </a>
        ) : (
          <p className="rg-closed">{open ? 'The form link has not been added yet.' : `Registration is ${state.toLowerCase()}.`}</p>
        )}
        <small className="rg-close">{form.closesAt ? `Closes on ${formatDate(form.closesAt)}.` : 'Closes when registration ends. Dates to be announced.'}</small>
        <small className="rg-gx2">Your answers go to the event team, not to this site.</small>
      </div>
      <p className="rg-note">Questions? Write to {chapterEmail}.</p>
    </section>
  );
}
