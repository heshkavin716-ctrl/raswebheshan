import type { Metadata } from 'next';
import { NewsScreen } from '@/mobile/NewsScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'News' };

export default function Page() {
  return <Responsive mobile={<NewsScreen />} />;
}
