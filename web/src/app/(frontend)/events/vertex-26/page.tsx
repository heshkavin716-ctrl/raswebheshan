import type { Metadata } from 'next';
import { EventScreen } from '@/mobile/EventScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: "Vertex'26" };

export default function Page() {
  return <Responsive mobile={<EventScreen />} />;
}
