import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsArticle } from '@/mobile/NewsArticle';
import { Responsive } from '@/mobile/Responsive';
import { getStory, stories } from '@/lib/news';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// micromaze-3-winners has its own page with the results table
export const generateStaticParams = () => stories.filter((s) => s.slug !== 'micromaze-3-winners').map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getStory((await params).slug);
  return { title: s?.title ?? 'News' };
}

export default async function Page({ params }: Props) {
  const s = getStory((await params).slug);
  if (!s) notFound();
  return <Responsive mobile={<NewsArticle story={s} />} />;
}
