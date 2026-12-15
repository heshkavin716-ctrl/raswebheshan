import type { Metadata } from 'next';
import { ComingSoon } from '@/components/ComingSoon';

export const metadata: Metadata = { title: 'Team sign-in' };

export default function Page() {
  return <ComingSoon title="Team sign-in" />;
}
