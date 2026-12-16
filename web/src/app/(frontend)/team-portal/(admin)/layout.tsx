import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { authConfigured, currentUser } from '@/lib/auth';

export const metadata: Metadata = { robots: { index: false, follow: false } };

/* Everything under the team portal needs a signed-in team member. While sign-in is not set up on a
   site (no database yet), these pages open as a read-only demo and nothing can be saved. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (authConfigured() && !(await currentUser())) redirect('/team-portal/login');
  return children;
}
