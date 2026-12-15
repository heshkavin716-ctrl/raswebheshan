import type { Metadata } from 'next';
import { EventKitScreen } from '@/mobile/EventKitScreen';
import { Responsive } from '@/mobile/Responsive';

export const metadata: Metadata = { title: "Vertex'26 event kit" };

export default function Page() {
  return <Responsive mobile={<EventKitScreen />} />;
}
