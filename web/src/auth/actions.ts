'use server';

import { randomInt } from 'node:crypto';
import QRCode from 'qrcode';
import { redirect } from 'next/navigation';
import {
  authConfigured, checkPassword, clearPending, clientKey, endSession, getPending, hashPassword, newBackupCodes, passwordProblem, setPending,
  sha, startSession, tooMany,
} from '@/lib/auth';
import { audit, ensureSchema, kvGet, kvSet, sql } from '@/lib/db';
import { sendMail } from '@/lib/mail';
import { newSecret, otpauthUrl, verifyTotp } from '@/lib/totp';

export type State = { error?: string; info?: string; step?: 1 | 2 } | undefined;

const generic = 'Check your email and password.';
const lockMsg = 'Too many tries. Please wait a few minutes and try again.';
type U = { id: number; email: string; password_hash: string | null; totp_secret: string | null; backup_codes: string[]; active: boolean };

async function userById(id: number) {
  await ensureSchema();
  return ((await sql()`select id, email, password_hash, totp_secret, backup_codes, active from users where id = ${id}`) as U[])[0];
}

/** Step 1: email and password. A right password only opens the code step, never the portal. */
export async function signIn(_: State, fd: FormData): Promise<State> {
  if (!authConfigured()) return { error: 'Sign-in is not set up on this site yet.' };
  const email = String(fd.get('email') ?? '').trim().toLowerCase().slice(0, 200);
  const password = String(fd.get('password') ?? '').slice(0, 200);
  if (await tooMany(`ip:${await clientKey()}`, 30) || (await tooMany(`login:${email}`, 6))) return { error: lockMsg };
  await ensureSchema();
  const u = ((await sql()`select id, email, password_hash, totp_secret, backup_codes, active from users where email = ${email}`) as U[])[0];
  const ok = await checkPassword(password, u?.password_hash ?? null);
  if (!u || !u.active || !ok) {
    if (u) await audit(email, 'sign-in failed');
    return { error: generic };
  }
  await setPending(u.id, u.totp_secret ? 'login' : 'setup');
  if (!u.totp_secret) redirect('/team-portal/setup');
  return { step: 2 };
}

/** Step 2: a 6-digit code from the authenticator app, or one backup code. */
export async function verifyCode(_: State, fd: FormData): Promise<State> {
  const pending = await getPending();
  if (!pending || pending.p !== 'login') return { error: 'Your sign-in timed out. Start again.', step: 1 };
  if (await tooMany(`code:${pending.u}`, 8)) return { error: lockMsg, step: 2 };
  const code = String(fd.get('code') ?? '').replace(/[\s-]/g, '');
  const u = await userById(pending.u);
  if (!u || !u.active || !u.totp_secret) return { error: 'Your sign-in timed out. Start again.', step: 1 };
  let ok = verifyTotp(u.totp_secret, code);
  if (!ok && code.length >= 8) {
    const h = sha(code.toUpperCase());
    if (u.backup_codes.includes(h)) {
      ok = true;
      await sql()`update users set backup_codes = array_remove(backup_codes, ${h}) where id = ${u.id}`;
      await audit(u.email, 'backup code used');
    }
  }
  if (!ok) return { error: 'That code did not work. Check the 6 digits and try again.', step: 2 };
  await audit(u.email, 'signed in');
  await startSession(u.id);
  redirect('/team-portal/home');
}

/** Backup: a 6-digit code sent to the invited email (needs the email service to be set up). */
export async function sendEmailCode(): Promise<State> {
  const pending = await getPending();
  if (!pending || pending.p !== 'login') return { error: 'Your sign-in timed out. Start again.', step: 1 };
  if (await tooMany(`mailcode:${pending.u}`, 3)) return { error: lockMsg, step: 2 };
  const u = await userById(pending.u);
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  await kvSet(`emailcode:${pending.u}`, { hash: sha(code), exp: Date.now() + 10 * 60_000 });
  const r = await sendMail({ to: u.email, subject: 'Your RAS team portal code', text: `Your sign-in code is ${code}. It works for 10 minutes. If you did not ask for it, ignore this email.\n\nIEEE RAS of IIT` });
  if (r === 'off') return { error: 'Email codes are not set up yet. Use your authenticator app, or ask an Admin to reset it.', step: 2 };
  return { info: 'We sent a 6-digit code to your email.', step: 2 };
}

export async function verifyEmailCode(_: State, fd: FormData): Promise<State> {
  const pending = await getPending();
  if (!pending || pending.p !== 'login') return { error: 'Your sign-in timed out. Start again.', step: 1 };
  if (await tooMany(`code:${pending.u}`, 8)) return { error: lockMsg, step: 2 };
  const saved = await kvGet<{ hash: string; exp: number }>(`emailcode:${pending.u}`);
  const code = String(fd.get('code') ?? '').replace(/\s/g, '');
  if (!saved || saved.exp < Date.now() || saved.hash !== sha(code)) return { error: 'That code did not work.', step: 2 };
  await kvSet(`emailcode:${pending.u}`, { hash: '', exp: 0 });
  const u = await userById(pending.u);
  await audit(u.email, 'signed in with an email code');
  await startSession(u.id);
  redirect('/team-portal/home');
}

export async function signOut() {
  await endSession();
  redirect('/team-portal/login');
}

export async function restartLogin() {
  await clearPending();
  redirect('/team-portal/login');
}

/* ---------- first sign-in after an invite ---------- */

export async function inviteUser(token: string) {
  if (!authConfigured() || !/^[0-9a-f]{48}$/.test(token)) return null;
  await ensureSchema();
  const rows = (await sql()`select id, email, name from users where invite_hash = ${sha(token)} and invite_expires > now() and active`) as { id: number; email: string; name: string }[];
  return rows[0] ?? null;
}

export async function acceptInvite(_: State, fd: FormData): Promise<State> {
  const token = String(fd.get('token') ?? '');
  if (await tooMany(`invite:${await clientKey()}`, 20)) return { error: lockMsg };
  const u = await inviteUser(token);
  if (!u) return { error: 'This invite link is not valid any more. Ask an Admin for a new one.' };
  const pw = String(fd.get('password') ?? '');
  if (pw !== String(fd.get('again') ?? '')) return { error: 'The two passwords do not match.' };
  const problem = passwordProblem(pw);
  if (problem) return { error: problem };
  await sql()`update users set password_hash = ${await hashPassword(pw)}, totp_pending = ${newSecret()}, totp_secret = null, backup_codes = '{}' where id = ${u.id}`;
  await setPending(u.id, 'setup');
  redirect('/team-portal/setup');
}

/** The data the authenticator set-up page shows: a QR code and the same secret as text. */
export async function setupData() {
  const pending = await getPending();
  if (!pending || pending.p !== 'setup') return null;
  const rows = (await sql()`select email, totp_pending from users where id = ${pending.u}`) as { email: string; totp_pending: string | null }[];
  const u = rows[0];
  if (!u) return null;
  let secret = u.totp_pending;
  if (!secret) {
    secret = newSecret();
    await sql()`update users set totp_pending = ${secret} where id = ${pending.u}`;
  }
  const qr = await QRCode.toDataURL(otpauthUrl(secret, u.email), { margin: 0, width: 352 });
  return { qr, secret: secret.replace(/(.{4})/g, '$1 ').trim() };
}

export type SetupState = (NonNullable<State> & { codes?: string[] }) | undefined;

export async function confirmSetup(_: SetupState, fd: FormData): Promise<SetupState> {
  const pending = await getPending();
  if (!pending || pending.p !== 'setup') return { error: 'This set-up timed out. Sign in again.' };
  if (await tooMany(`code:${pending.u}`, 8)) return { error: lockMsg };
  const rows = (await sql()`select email, totp_pending from users where id = ${pending.u}`) as { email: string; totp_pending: string | null }[];
  const u = rows[0];
  if (!u?.totp_pending || !verifyTotp(u.totp_pending, String(fd.get('code') ?? ''))) return { error: 'That code did not work. Check the 6 digits and try again.' };
  const { codes, hashes } = newBackupCodes();
  await sql()`update users set totp_secret = totp_pending, totp_pending = null, backup_codes = ${hashes}, invite_hash = null, invite_expires = null where id = ${pending.u}`;
  await audit(u.email, 'authenticator set up');
  return { codes };
}

export async function finishSetup() {
  const pending = await getPending();
  if (pending?.p === 'setup') await startSession(pending.u);
  redirect('/team-portal/home');
}
