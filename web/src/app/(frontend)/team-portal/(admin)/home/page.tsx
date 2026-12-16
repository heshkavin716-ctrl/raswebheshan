import type { Metadata } from 'next';
import { AdminShell } from '@/admin/AdminShell';
import { HomeAdmin } from '@/admin/HomeAdmin';
import { can, currentUser } from '@/lib/auth';
import { latestEvents, statusOf } from '@/lib/home';
import { loadHomeDraft } from '@/lib/settings';

export const metadata: Metadata = { title: 'Team portal: home page', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const user = await currentUser();
  const { draft, hasDraft } = await loadHomeDraft();
  // open registrations first, then the newest events
  const list = latestEvents(6);
  const open = list.filter((e) => statusOf(e).tone === 'open');
  const events = [...open, ...list.filter((e) => !open.includes(e))].slice(0, 3).map((e) => ({ slug: e.slug, name: e.name, line: statusOf(e).line }));
  return (
    <AdminShell active="home" user={user}>
      <HomeAdmin initial={draft} events={events} hasDraft={hasDraft} canHome={!user || can.home(user)} canSponsors={!user || can.sponsors(user)} />
    </AdminShell>
  );
}
