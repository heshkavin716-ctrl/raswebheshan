import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { setupData } from '@/auth/actions';
import { LoginShell, SetupForm } from '@/auth/LoginUI';
import { authConfigured } from '@/lib/auth';

export const metadata: Metadata = { title: 'Set up your authenticator', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Page() {
  if (!authConfigured()) redirect('/team-portal/login');
  const data = await setupData();
  if (!data) redirect('/team-portal/login');
  return (
    <LoginShell>
      <SetupForm qr={data.qr} secret={data.secret} />
    </LoginShell>
  );
}
