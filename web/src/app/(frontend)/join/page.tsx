import type { Metadata } from 'next';
import { JoinScreen } from '@/mobile/JoinScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'Join RAS' };

export default function Page() {
  return <Responsive mobile={<JoinScreen />} />;
}
