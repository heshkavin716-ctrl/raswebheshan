import type { Metadata } from 'next';
import { LinksScreen } from '@/mobile/LinksScreen';
import { Responsive } from '@/mobile/Responsive';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Links' };

const links = [
  ['Register: RobotNexus 2026', '/events/robotnexus-2026/register'],
  ['MicroMaze 3.0 results', '/competitions/micromaze'],
  ['Latest news', '/news'],
  ['Start learning robotics', '/academy/esp32'],
  ['Partner with us', '/partner'],
] as const;

function Desktop() {
  return (
    <main className="links-page">
      <img src="/img/logo-white.png" alt="RAS of IIT logo" />
      <h1 className="disp">IEEE RAS of IIT</h1>
      <p>Robotics and automation, built at IIT</p>
      {links.map(([label, href], i) => (
        <Link key={href} href={href} className={i === 0 ? 'primary' : undefined}>
          {label}
        </Link>
      ))}
      <div className="social">
        <a href="#">Facebook</a>
        <a href="#">LinkedIn</a>
        <a href="#">YouTube</a>
        <a href="#">WhatsApp</a>
      </div>
      <small>The top link follows the next event by itself</small>
    </main>
  );
}

export default function Page() {
  return (
    <Responsive mobile={<LinksScreen />}>
      <Desktop />
    </Responsive>
  );
}
