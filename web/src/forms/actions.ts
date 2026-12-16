'use server';

import { clientKey, tooMany } from '@/lib/auth';
import { cloudConfigured, uploadCv } from '@/lib/cloud';
import { dbConfigured, ensureSchema, sql } from '@/lib/db';
import { type Errors, type Submission, cvOn, formState, loadForm, validate } from '@/lib/forms';
import { sendMail } from '@/lib/mail';

export type SubmitResult = { ok: true; mail: 'sent' | 'queued' | 'off' } | { ok: false; errors: Errors; message?: string };

/** Saves a registration. Everything is checked again here; the browser's checks are only for comfort. */
export async function submitRegistration(slug: string, formData: FormData): Promise<SubmitResult> {
  if (!dbConfigured()) return { ok: false, errors: {}, message: 'Registration is not live on this site yet. Please check back soon.' };
  const form = await loadForm(slug);
  if (form.source !== 'builtin') return { ok: false, errors: {}, message: 'This form is not taking answers here.' };
  if (formState(form).state !== 'open') return { ok: false, errors: {}, message: 'Registration is not open right now.' };
  if (formData.get('website')) return { ok: true, mail: 'off' }; // hidden field: only robots fill it in

  if (await tooMany(`reg:${await clientKey()}`, 20)) return { ok: false, errors: {}, message: 'Too many tries. Please wait a few minutes.' };

  let input: Submission;
  try {
    input = JSON.parse(String(formData.get('data') ?? '{}')) as Submission;
  } catch {
    return { ok: false, errors: {}, message: 'Something went wrong. Please try again.' };
  }
  const file = formData.get('cv');
  const cv = file instanceof File && file.size > 0 && cvOn(form) ? file : null;
  const { errors, clean } = validate(form, { ...input, hasCv: !!cv });
  if (Object.keys(errors).length) return { ok: false, errors };

  let cvRef: string | null = null;
  if (cv) {
    if (!cloudConfigured()) return { ok: false, errors: { cv: 'CV upload is not available right now. You can send the form without it.' } };
    try {
      cvRef = await uploadCv(cv);
    } catch (e) {
      return { ok: false, errors: { cv: e instanceof Error ? e.message : 'The CV could not be uploaded.' } };
    }
  }

  await ensureSchema();
  await sql()`insert into submissions (form, answers, members, cv_ref, consent) values
    (${slug}, ${JSON.stringify(clean.answers)}::jsonb, ${JSON.stringify(clean.members)}::jsonb, ${cvRef}, ${JSON.stringify(clean.consent)}::jsonb)`;

  const mail = await sendMail({
    to: clean.answers.email,
    subject: `You are registered: ${form.title}`,
    text: `Hello ${clean.answers.name},\n\nYour registration for ${form.title} is saved. We will write to this address with the next steps.\n\nIEEE RAS of IIT`,
  });
  return { ok: true, mail };
}
