import type { Metadata } from 'next';
import { AdminHomeScreen } from '@/mobile/AdminHomeScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'Team portal', robots: { index: false, follow: false } };

export default function Page() {
  return <Responsive mobile={<AdminHomeScreen />} />;
}
