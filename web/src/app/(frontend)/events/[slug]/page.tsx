import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EventPage } from '@/mobile/EventPage';
import { Responsive } from '@/mobile/Responsive';
import { events, getEvent } from '@/lib/events';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// vertex-26 has its own page with the full programme
export const generateStaticParams = () => events.filter((e) => e.slug !== 'vertex-26').map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getEvent((await params).slug);
  return { title: e?.name ?? 'Event' };
}

export default async function Page({ params }: Props) {
  const e = getEvent((await params).slug);
  if (!e) notFound();
  return <Responsive mobile={<EventPage event={e} />} />;
}
