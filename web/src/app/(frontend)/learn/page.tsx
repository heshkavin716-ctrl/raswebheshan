import type { Metadata } from 'next';
import { LearnScreen } from '@/mobile/LearnScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'Academy' };

export default function Page() {
  return <Responsive mobile={<LearnScreen />} />;
}
