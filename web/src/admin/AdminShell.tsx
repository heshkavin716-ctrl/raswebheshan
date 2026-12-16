import Link from 'next/link';
import type { ReactNode } from 'react';
import { signOut } from '@/auth/actions';
import { type User, roleLabels } from '@/lib/auth';

type Active = 'home' | 'forms';

const items: { label: string; href?: string; key?: Active }[] = [
  { label: 'Today', href: '/team-portal' },
  { label: 'Stories' },
  { label: 'Events' },
  { label: 'Forms', href: '/team-portal/forms', key: 'forms' },
  { label: 'Home page', href: '/team-portal/home', key: 'home' },
  { label: 'Sponsors', href: '/team-portal/home#sponsors' },
  { label: 'Posts', href: '/team-portal/posts' },
  { label: 'Team' },
  { label: 'Settings' },
];

const phoneTabs = [
  ['Today', '/team-portal'],
  ['Stories', ''],
  ['Events', '/team-portal/forms'],
  ['Posts', '/team-portal/posts'],
  ['Site', '/team-portal/home'],
] as const;

/** The admin frame: a sidebar on desktop, a bottom tab bar on a phone. */
export function AdminShell({ active, user, children }: { active: Active; user: User | null; children: ReactNode }) {
  return (
    <div className="hc bk ad">
      <aside className="ad-side">
        <div className="ad-brand">
          <img src="/img/m/logo-white.png" alt="" />
          RAS admin
        </div>
        <nav className="ad-nav" aria-label="Admin">
          {items.map((i) =>
            i.href ? (
              <Link href={i.href} key={i.label} className={i.key === active ? 'on' : undefined} aria-current={i.key === active ? 'page' : undefined}>
                {i.label}
              </Link>
            ) : (
              <span key={i.label} title="Not built yet">
                {i.label}
              </span>
            ),
          )}
        </nav>
        <div className="ad-me">
          <b>{user?.name || user?.email || '[Your name]'}</b>
          <span>{user ? user.roles.map((r) => roleLabels[r]).join(' · ') : 'Admin · Editor'}</span>
          {user && (
            <form action={signOut}>
              <button className="ad-up" style={{ margin: 0 }}>
                Sign out
              </button>
            </form>
          )}
        </div>
      </aside>
      <main className="ad-main">
        <div className="ad-phonebar">
          <img src="/img/m/logo-white.png" alt="" />
          RAS admin
        </div>
        <div className="ad-inner">
          {!user && (
            <div className="ad-banner" role="note">
              Demo: sign-in and the database are not connected on this site, so changes cannot be saved. This shows how the screen works.
            </div>
          )}
          {children}
        </div>
      </main>
      <nav className="ad-tabs" aria-label="Admin tabs">
        {phoneTabs.map(([t, h]) =>
          h ? (
            <Link href={h} key={t} className={(t === 'Site' && active === 'home') || (t === 'Events' && active === 'forms') ? 'on' : undefined}>
              {t}
            </Link>
          ) : (
            <span key={t}>{t}</span>
          ),
        )}
      </nav>
    </div>
  );
}
