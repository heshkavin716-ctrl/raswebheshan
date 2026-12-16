'use server';

import { revalidatePath } from 'next/cache';
import { type User, authConfigured, can, currentUser } from '@/lib/auth';
import { uploadLogo } from '@/lib/cloud';
import { audit, dbConfigured, ensureSchema, kvGet, kvSet, sql } from '@/lib/db';
import { type FormConfig, isGoogleFormUrl, mergeForm } from '@/lib/forms';
import { type HomeSettings, mergeHome } from '@/lib/home';
import { HOME_DRAFT, HOME_PUBLISHED } from '@/lib/settings';

export type Result = { ok: true; message?: string; url?: string } | { ok: false; message: string };

const demo: Result = { ok: false, message: 'This is a demo: sign-in and the database are not connected on this site, so nothing can be saved.' };

/** The signed-in team member, or an explanation of why not. Every change goes through here. */
async function who(check: (u: User) => boolean): Promise<{ user: User } | { fail: Result }> {
  if (!authConfigured() || !dbConfigured()) return { fail: demo };
  const user = await currentUser();
  if (!user) return { fail: { ok: false, message: 'Please sign in again.' } };
  if (!check(user)) return { fail: { ok: false, message: 'Your role cannot change this.' } };
  return { user };
}

const safeHref = (h: string) => /^\/[^/\\]/.test(h) || h === '/' || /^https:\/\/[^\s]+$/.test(h);
const safeImg = (h: string) => /^\/img\//.test(h) || /^https:\/\/res\.cloudinary\.com\//.test(h);

function cleanHome(input: HomeSettings): HomeSettings {
  const m = mergeHome(input);
  return {
    featured: String(m.featured).slice(0, 60),
    stories: m.stories.slice(0, 12).map((s) => ({
      id: String(s.id).slice(0, 40),
      title: String(s.title).slice(0, 30),
      image: safeImg(s.image) ? s.image : '/img/m/logo.png',
      href: safeHref(s.href) ? s.href : '/news',
      enabled: !!s.enabled,
    })),
    sections: m.sections.map((s) => ({ key: s.key, enabled: !!s.enabled })),
    sponsors: m.sponsors.slice(0, 40).map((s) => ({
      id: String(s.id).slice(0, 40),
      name: String(s.name).slice(0, 80),
      enabled: !!s.enabled,
      ...(s.logo && /^https:\/\/res\.cloudinary\.com\//.test(s.logo) ? { logo: s.logo } : {}),
    })),
  };
}

async function currentDraft() {
  return mergeHome((await kvGet<HomeSettings>(HOME_DRAFT)) ?? (await kvGet<HomeSettings>(HOME_PUBLISHED)));
}

/** Home page changes stay in a draft until Publish. Editors and Admins may change the page; only Sponsors managers and Admins the sponsors. */
export async function saveHomeDraft(input: HomeSettings): Promise<Result> {
  const w = await who(can.home);
  if ('fail' in w) return w.fail;
  const next = cleanHome(input);
  const before = await currentDraft();
  if (JSON.stringify(next.sponsors) !== JSON.stringify(before.sponsors) && !can.sponsors(w.user)) {
    return { ok: false, message: 'Only a Sponsors manager or an Admin can change the sponsors.' };
  }
  await kvSet(HOME_DRAFT, next);
  await audit(w.user.email, 'home page draft saved');
  return { ok: true, message: 'Draft saved' };
}

export async function publishHome(): Promise<Result> {
  const w = await who(can.home);
  if ('fail' in w) return w.fail;
  const draft = await kvGet<HomeSettings>(HOME_DRAFT);
  if (!draft) return { ok: true, message: 'Nothing new to publish' };
  await kvSet(HOME_PUBLISHED, draft);
  await audit(w.user.email, 'home page published');
  revalidatePath('/');
  return { ok: true, message: 'Published. The home page updates within a minute.' };
}

/** A partner logo, stored exactly as uploaded. */
export async function uploadSponsorLogo(fd: FormData): Promise<Result> {
  const w = await who(can.sponsors);
  if ('fail' in w) return w.fail;
  const file = fd.get('file');
  if (!(file instanceof File) || !file.size) return { ok: false, message: 'Choose a file first.' };
  try {
    const url = await uploadLogo(file);
    await audit(w.user.email, 'logo uploaded', { for: String(fd.get('id')) });
    return { ok: true, url };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : 'Upload failed.' };
  }
}

export async function uploadStoryImage(fd: FormData): Promise<Result> {
  const w = await who(can.home);
  if ('fail' in w) return w.fail;
  const file = fd.get('file');
  if (!(file instanceof File) || !file.size) return { ok: false, message: 'Choose a file first.' };
  try {
    return { ok: true, url: await uploadLogo(file) };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : 'Upload failed.' };
  }
}

/* ---------- forms ---------- */

const dateRe = /^\d{4}-\d{2}-\d{2}$/;

export async function saveForm(input: FormConfig): Promise<Result> {
  const w = await who(can.forms);
  if ('fail' in w) return w.fail;
  const f = mergeForm(input.slug, input);
  if (f.source === 'google' && !isGoogleFormUrl(f.googleUrl)) {
    return { ok: false, message: 'Paste a Google Form link (https, docs.google.com/forms or forms.gle) before saving.' };
  }
  for (const d of [f.opensAt, f.closesAt, f.cvDeleteOn]) if (d && !dateRe.test(d)) return { ok: false, message: 'Dates must look like 2026-11-13.' };
  const clean: FormConfig = {
    ...f,
    title: f.title.slice(0, 80),
    googleUrl: f.googleUrl.trim(),
    cvCompany: f.cvCompany.trim().slice(0, 80),
    questions: f.questions.slice(0, 30).map((q) => ({ key: q.key.slice(0, 40), label: q.label.slice(0, 120), required: !!q.required, enabled: !!q.enabled, ...(q.custom ? { custom: true } : {}) })),
  };
  await kvSet(`form:${clean.slug}`, clean);
  await audit(w.user.email, 'form saved', { form: clean.slug, source: clean.source });
  revalidatePath(`/events/${clean.slug}/register`);
  revalidatePath('/join');
  return { ok: true, message: 'Saved' };
}

/** Checks that a Google Form link is allowed and that the page really loads. */
export async function checkGoogleLink(url: string): Promise<Result> {
  if (authConfigured() && !(await currentUser())) return { ok: false, message: 'Please sign in again.' };
  if (!isGoogleFormUrl(url)) return { ok: false, message: 'This is not a Google Form link. It must be https and start with docs.google.com/forms or forms.gle.' };
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(7000), headers: { 'User-Agent': 'Mozilla/5.0 (link check)' } });
    const host = new URL(res.url).hostname;
    if (!res.ok) return { ok: false, message: `The link did not load (it answered ${res.status}).` };
    if (host !== 'docs.google.com') return { ok: false, message: 'The link does not lead to a Google Form.' };
    return { ok: true, message: 'The link works.' };
  } catch {
    return { ok: false, message: 'The link could not be opened. Check it and try again.' };
  }
}

export async function submissionCounts(): Promise<Record<string, number>> {
  if (!dbConfigured()) return {};
  try {
    await ensureSchema();
    const rows = (await sql()`select form, count(*)::int as n from submissions group by form`) as { form: string; n: number }[];
    return Object.fromEntries(rows.map((r) => [r.form, r.n]));
  } catch {
    return {};
  }
}
