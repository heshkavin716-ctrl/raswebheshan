'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const nav = [
  ['About', '/about'],
  ['Competitions', '/competitions/micromaze'],
  ['Events', '/events'],
  ['Projects', '/projects/network-hangman'],
  ['Academy', '/academy/esp32'],
  ['News', '/news'],
  ['Impact', '/impact'],
  ['Sponsors', '/sponsors'],
] as const;

export function SiteHeader({ variant }: { variant: 'home' | 'page' }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => path === href || path.startsWith(`/${href.split('/')[1]}/`);

  return (
    <header className={`site-header ${variant}`}>
      <div className="wrap bar">
        <Link href="/" className="brand">
          <img src="/img/logo-white.png" alt="RAS of IIT logo" />
          <span className="hide-m">
            <strong>IEEE RAS of IIT</strong>
            <span>Student Branch Chapter</span>
          </span>
        </Link>
        <nav className="hide-m" aria-label="Main">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className={active(href) ? 'on' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/#join" className="join hide-m">
          Join RAS
        </Link>
        <button
          type="button"
          className="menu-button only-m"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="menu only-m" aria-label="Menu">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/#join" className="join" onClick={() => setOpen(false)}>
            Join RAS
          </Link>
        </nav>
      )}
    </header>
  );
}
