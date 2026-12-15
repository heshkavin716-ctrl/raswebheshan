import type { Metadata } from 'next';
import { MenuScreen } from '@/mobile/MenuScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'More' };

export default function Page() {
  return <Responsive mobile={<MenuScreen />} />;
}
