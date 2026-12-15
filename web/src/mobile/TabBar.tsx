import Link from 'next/link';

const tabs = [
  { n: 1, href: '/', label: 'Home', icon: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" /> },
  {
    n: 4,
    href: '/news',
    label: 'News',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9h10M7 13h10M7 17h6" />
      </>
    ),
  },
  {
    n: 2,
    href: '/events',
    label: 'Events',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
  {
    n: 3,
    href: '/partners',
    label: 'Partners',
    icon: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  },
  { n: 5, href: '/more', label: 'More', icon: <path d="M4 7h16M4 12h16M4 17h16" /> },
];

export function TabBar({ active }: { active: number }) {
  return (
    <nav className="tb" aria-label="Main">
      {tabs.map((t) => (
        <Link key={t.n} href={t.href} className={`T${t.n}${t.n === active ? ' on' : ''}`} aria-current={t.n === active ? 'page' : undefined}>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            {t.icon}
          </svg>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
