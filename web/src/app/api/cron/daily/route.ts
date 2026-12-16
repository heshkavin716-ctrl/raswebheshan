import { NextResponse } from 'next/server';
import { cloudConfigured, deleteCv } from '@/lib/cloud';
import { audit, dbConfigured, ensureSchema, sql } from '@/lib/db';
import { formSlugs, loadForm } from '@/lib/forms';
import { flushQueue } from '@/lib/mail';

export const dynamic = 'force-dynamic';

/** Runs once a day: deletes CVs on their set date and sends queued mail while the daily cap allows. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!dbConfigured()) return NextResponse.json({ ok: true, skipped: 'no database' });

  await ensureSchema();
  const today = new Date().toISOString().slice(0, 10);
  let deleted = 0;
  if (cloudConfigured()) {
    for (const slug of formSlugs) {
      const form = await loadForm(slug);
      if (!form.cvDeleteOn || form.cvDeleteOn > today) continue;
      const rows = (await sql()`select id, cv_ref from submissions where form = ${slug} and cv_ref is not null`) as { id: number; cv_ref: string }[];
      for (const r of rows) {
        try {
          await deleteCv(r.cv_ref);
          await sql()`update submissions set cv_ref = null where id = ${r.id}`;
          deleted++;
        } catch {
          // left in place; tried again tomorrow
        }
      }
      if (rows.length) await audit('system', `CVs deleted for ${slug}`, { count: rows.length });
    }
  }
  const sent = await flushQueue();
  return NextResponse.json({ ok: true, deleted, sent });
}
