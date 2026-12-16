import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginFlow, LoginShell } from '@/auth/LoginUI';
import { authConfigured, currentUser, getPending } from '@/lib/auth';

export const metadata: Metadata = { title: 'Team sign-in', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Page() {
  if (await currentUser()) redirect('/team-portal/home');
  const pending = await getPending();
  return (
    <LoginShell demo={!authConfigured()}>
      <LoginFlow initial={pending?.p === 'login' ? 2 : 1} />
    </LoginShell>
  );
}
