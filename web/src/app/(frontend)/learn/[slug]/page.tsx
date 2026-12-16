import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuideScreen } from '@/mobile/GuideScreen';
import { Responsive } from '@/mobile/Responsive';
import { getPractical, practicals } from '@/mobile/practicals';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Practical 1 is /learn/esp32
export const generateStaticParams = () => practicals.filter((p) => p.n > 1).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPractical((await params).slug);
  return { title: p ? `${p.title}: VERTEX'26 practical ${p.n}` : 'Academy' };
}

export default async function Page({ params }: Props) {
  const p = getPractical((await params).slug);
  if (!p) notFound();
  return <Responsive mobile={<GuideScreen n={p.n} />} />;
}
