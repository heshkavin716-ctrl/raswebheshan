import { createHash, createHmac, randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { promisify } from 'node:util';
import { dbConfigured, ensureSchema, sql } from './db';

/* Team sign-in: invite only. Password, then a 6-digit code from an authenticator app (or an emailed
   code as a backup). Sessions are signed cookies; nothing here reveals whether an email exists. */

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export type Role = 'admin' | 'editor' | 'sponsors' | 'events';
export type User = { id: number; email: string; name: string; roles: Role[] };

export const roleLabels: Record<Role, string> = { admin: 'Admin', editor: 'Editor', sponsors: 'Sponsors manager', events: 'Events manager' };

/** Who may change what (generic roles). Admins may do everything. */
export const can = {
  home: (u: User) => u.roles.some((r) => r === 'admin' || r === 'editor'),
  sponsors: (u: User) => u.roles.some((r) => r === 'admin' || r === 'sponsors'),
  forms: (u: User) => u.roles.some((r) => r === 'admin' || r === 'events'),
};

const secret = () => {
  const s = process.env.AUTH_SECRET || process.env.PAYLOAD_SECRET;
  if (!s || s.length < 24) throw new Error('A long AUTH_SECRET (or PAYLOAD_SECRET) is needed for sign-in');
  return s;
};
export const authConfigured = () => dbConfigured() && !!(process.env.AUTH_SECRET || process.env.PAYLOAD_SECRET);

/* ---------- passwords ---------- */
export async function hashPassword(pw: string) {
  const salt = randomBytes(16);
  const h = await scrypt(pw, salt, 64);
  return `s1$${salt.toString('hex')}$${h.toString('hex')}`;
}
export async function checkPassword(pw: string, stored: string | null) {
  // always do the same work, so timing does not show whether the account exists
  const [v, salt, hash] = (stored ?? `s1$${'00'.repeat(16)}$${'00'.repeat(64)}`).split('$');
  const h = await scrypt(pw, Buffer.from(salt, 'hex'), 64);
  const ok = v === 's1' && timingSafeEqual(h, Buffer.from(hash, 'hex'));
  return !!stored && ok;
}
export const passwordProblem = (pw: string) =>
  pw.length < 10 ? 'Use at least 10 characters.' : !/[a-z]/i.test(pw) || !/\d/.test(pw) ? 'Use letters and at least one number.' : null;

export const sha = (s: string) => createHash('sha256').update(s).digest('hex');

/* ---------- signed cookies ---------- */
function sign(payload: object, ttlSec: number) {
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + ttlSec })).toString('base64url');
  return `${body}.${createHmac('sha256', secret()).update(body).digest('base64url')}`;
}
function unsign<T>(token: string | undefined): (T & { exp: number }) | null {
  if (!token) return null;
  const [body, mac] = token.split('.');
  if (!body || !mac) return null;
  const want = createHmac('sha256', secret()).update(body).digest();
  const got = Buffer.from(mac, 'base64url');
  if (got.length !== want.length || !timingSafeEqual(got, want)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString()) as T & { exp: number };
    return p.exp > Date.now() / 1000 ? p : null;
  } catch {
    return null;
  }
}

const cookieOpts = (maxAge: number) => ({ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/', maxAge });

/** Step 1 done (password right): a short-lived cookie that only allows the code step. */
export async function setPending(userId: number, purpose: 'login' | 'setup') {
  (await cookies()).set('ras_pending', sign({ u: userId, p: purpose }, 600), cookieOpts(600));
}
export async function getPending() {
  if (!authConfigured()) return null;
  return unsign<{ u: number; p: 'login' | 'setup' }>((await cookies()).get('ras_pending')?.value);
}
export async function clearPending() {
  (await cookies()).set('ras_pending', '', cookieOpts(0));
}
export async function startSession(userId: number) {
  (await cookies()).set('ras_session', sign({ u: userId }, 12 * 3600), cookieOpts(12 * 3600));
  await clearPending();
}
export async function endSession() {
  (await cookies()).set('ras_session', '', cookieOpts(0));
  await clearPending();
}

type Row = { id: number; email: string; name: string; roles: Role[]; active: boolean };
export async function currentUser(): Promise<User | null> {
  if (!authConfigured()) return null;
  const s = unsign<{ u: number }>((await cookies()).get('ras_session')?.value);
  if (!s) return null;
  await ensureSchema();
  const rows = (await sql()`select id, email, name, roles, active from users where id = ${s.u}`) as Row[];
  const r = rows[0];
  return r && r.active ? { id: r.id, email: r.email, name: r.name, roles: r.roles } : null;
}

/* ---------- limits ---------- */
export async function clientKey() {
  const h = await headers();
  return (h.get('x-forwarded-for') ?? 'local').split(',')[0].trim();
}
/** True when this key has made too many attempts in the last 15 minutes. Counts this attempt. */
export async function tooMany(key: string, max = 12) {
  await ensureSchema();
  await sql()`delete from attempts where at < now() - interval '1 day'`;
  const rows = (await sql()`select count(*)::int as n from attempts where key = ${key} and at > now() - interval '15 minutes'`) as { n: number }[];
  await sql()`insert into attempts (key) values (${key})`;
  return rows[0].n >= max;
}

/* ---------- invites and backup codes ---------- */
export function newInviteToken() {
  const token = randomBytes(24).toString('hex');
  return { token, hash: sha(token) };
}

export function newBackupCodes(n = 8) {
  const codes = Array.from({ length: n }, () => randomBytes(5).toString('hex').toUpperCase().replace(/(.{5})(.{5})/, '$1-$2'));
  return { codes, hashes: codes.map((c) => sha(c.replace('-', ''))) };
}
