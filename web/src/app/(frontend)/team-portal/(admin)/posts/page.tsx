import type { Metadata } from 'next';
import { AdminPostsScreen } from '@/mobile/AdminPostsScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'Team portal: posts', robots: { index: false, follow: false } };

export default function Page() {
  return <Responsive mobile={<AdminPostsScreen />} />;
}
