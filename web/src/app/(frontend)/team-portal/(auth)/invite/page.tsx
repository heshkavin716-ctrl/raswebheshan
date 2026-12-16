import type { Metadata } from 'next';
import Link from 'next/link';
import { inviteUser } from '@/auth/actions';
import { InviteForm, LoginShell } from '@/auth/LoginUI';

export const metadata: Metadata = { title: 'Team invite', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const token = (await searchParams).token ?? '';
  const user = await inviteUser(token);
  return (
    <LoginShell>
      {user ? (
        <InviteForm token={token} name={user.name} />
      ) : (
        <>
          <div className="kick mono">Invite</div>
          <h1>This link has expired</h1>
          <p className="lg-sub">Invite links work once and for a limited time. Ask an Admin to send you a new one.</p>
          <p className="lg-sub">
            <Link href="/team-portal/login" style={{ textDecoration: 'underline' }}>
              Back to sign in
            </Link>
          </p>
        </>
      )}
    </LoginShell>
  );
}
