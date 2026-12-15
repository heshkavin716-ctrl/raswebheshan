import type { Metadata } from 'next';
import { ArticleScreen } from '@/mobile/ArticleScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: 'MicroMaze 3.0 winners' };

export default function Page() {
  return <Responsive mobile={<ArticleScreen />} />;
}
