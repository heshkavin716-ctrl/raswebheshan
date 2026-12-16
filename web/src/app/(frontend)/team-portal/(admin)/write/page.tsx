import type { Metadata } from 'next';
import { AdminWriteScreen } from '@/mobile/AdminWriteScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'Team portal: write', robots: { index: false, follow: false } };

export default function Page() {
  return <Responsive mobile={<AdminWriteScreen />} />;
}
