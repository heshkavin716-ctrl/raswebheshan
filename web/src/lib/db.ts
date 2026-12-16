import { createHash } from 'node:crypto';
import { neon } from '@neondatabase/serverless';

/* The site database (Neon Postgres). When no connection string is set, the site runs without it:
   pages use their built-in defaults and the admin is read-only. */

type Sql = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<unknown[]>;

/** DEV_DB=pglite runs the site against a throwaway in-memory database, for local testing only. */
const dev = () => process.env.DEV_DB === 'pglite';
export const dbConfigured = () => !!process.env.DATABASE_URL || dev();

let client: Sql | null = null;
let local: Promise<{ query: (text: string, params: unknown[]) => Promise<{ rows: unknown[] }> }> | null = null;
export function sql(): Sql {
  if (client) return client;
  if (dev()) {
    const name = '@electric-sql/pglite';
    local ??= import(/* webpackIgnore: true */ name).then((m) => new m.PGlite());
    client = async (strings, ...values) => {
      const text = strings.reduce((a, part, i) => a + part + (i < values.length ? `$${i + 1}` : ''), '');
      return (await (await local!).query(text, values)).rows;
    };
    return client;
  }
  if (!process.env.DATABASE_URL) throw new Error('Database is not configured');
  return (client = neon(process.env.DATABASE_URL) as unknown as Sql);
}

let ready: Promise<void> | null = null;
/** Creates the tables the first time they are needed. */
export function ensureSchema() {
  return (ready ??= (async () => {
    const q = sql();
    await q`create table if not exists kv (key text primary key, value jsonb not null, updated_at timestamptz not null default now())`;
    await q`create table if not exists users (
      id serial primary key, email text unique not null, name text not null default '', roles text[] not null default '{}',
      password_hash text, totp_secret text, totp_pending text, backup_codes text[] not null default '{}',
      invite_hash text, invite_expires timestamptz, failed int not null default 0, locked_until timestamptz,
      active boolean not null default true, created_at timestamptz not null default now())`;
    await q`create table if not exists submissions (
      id serial primary key, form text not null, answers jsonb not null, members jsonb not null default '[]',
      cv_ref text, consent jsonb not null default '{}', created_at timestamptz not null default now())`;
    await q`create table if not exists audit_log (id serial primary key, at timestamptz not null default now(), who text not null, what text not null, detail jsonb)`;
    await q`create table if not exists attempts (key text not null, at timestamptz not null default now())`;
    if (dev() && process.env.DEV_INVITE_TOKEN) {
      const hash = createHash('sha256').update(process.env.DEV_INVITE_TOKEN).digest('hex');
      await q`insert into users (email, name, roles, invite_hash, invite_expires) values ('qa@example.com', 'QA Tester', ${['admin']}, ${hash}, now() + interval '1 day') on conflict (email) do nothing`;
    }
  })().catch((e) => {
    ready = null;
    throw e;
  }));
}

export async function kvGet<T>(key: string): Promise<T | null> {
  if (!dbConfigured()) return null;
  try {
    await ensureSchema();
    const rows = (await sql()`select value from kv where key = ${key}`) as { value: T }[];
    return rows[0]?.value ?? null;
  } catch {
    return null;
  }
}

export async function kvSet(key: string, value: unknown) {
  await ensureSchema();
  await sql()`insert into kv (key, value, updated_at) values (${key}, ${JSON.stringify(value)}::jsonb, now())
    on conflict (key) do update set value = excluded.value, updated_at = now()`;
}

export async function audit(who: string, what: string, detail?: unknown) {
  if (!dbConfigured()) return;
  await ensureSchema();
  await sql()`insert into audit_log (who, what, detail) values (${who}, ${what}, ${detail ? JSON.stringify(detail) : null}::jsonb)`;
}
