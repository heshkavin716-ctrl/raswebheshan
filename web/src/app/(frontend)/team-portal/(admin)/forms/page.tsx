import type { Metadata } from 'next';
import { AdminShell } from '@/admin/AdminShell';
import { submissionCounts } from '@/admin/actions';
import { FormsAdmin } from '@/admin/FormsAdmin';
import { can, currentUser } from '@/lib/auth';
import { dbConfigured } from '@/lib/db';
import { formSlugs, formState, loadForm } from '@/lib/forms';

export const metadata: Metadata = { title: 'Team portal: forms', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const user = await currentUser();
  const counts = await submissionCounts();
  const rows = await Promise.all(
    formSlugs.map(async (slug) => {
      const form = await loadForm(slug);
      return { form, state: formState(form).label, count: dbConfigured() ? (counts[slug] ?? 0) : null };
    }),
  );
  return (
    <AdminShell active="forms" user={user}>
      <FormsAdmin rows={rows} canEdit={!user || can.forms(user)} />
    </AdminShell>
  );
}
