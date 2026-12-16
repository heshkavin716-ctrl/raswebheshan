import type { Metadata } from 'next';
import Link from 'next/link';
import { Home } from '@/home/Home';
import { loadHomeDraft } from '@/lib/settings';

export const metadata: Metadata = { title: 'Preview: home page', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

/** The home page as it will look after Publish. */
export default async function Page() {
  const { draft } = await loadHomeDraft();
  return (
    <>
      <div role="note" style={{ position: 'sticky', top: 0, zIndex: 50, background: '#BA024A', color: '#fff', textAlign: 'center', padding: '8px 12px', fontFamily: 'var(--f-inter), sans-serif', fontSize: 13, fontWeight: 600 }}>
        Preview of your draft. It is not published yet. <Link href="/team-portal/home" style={{ textDecoration: 'underline' }}>Back to the admin</Link>
      </div>
      <Home settings={draft} />
    </>
  );
}
