// Creates (or renews) an invite for a team member and prints the link.
// Usage: node --env-file=.env.local scripts/invite.mjs <email> "<Full name>" <roles> [site url]
//   roles: comma list of admin, editor, sponsors, events
import { createHash, randomBytes } from 'node:crypto';
import { ensureSchema, sql } from '../src/lib/db.ts';

const [email, name = '', roles = 'editor', site = 'http://localhost:3000'] = process.argv.slice(2);
if (!email) {
  console.error('Usage: node --env-file=.env.local scripts/invite.mjs <email> "<Full name>" <roles> [site url]');
  process.exit(1);
}
const list = roles.split(',').map((r) => r.trim());
if (!list.every((r) => ['admin', 'editor', 'sponsors', 'events'].includes(r))) {
  console.error('Roles must be from: admin, editor, sponsors, events');
  process.exit(1);
}
const token = randomBytes(24).toString('hex');
const hash = createHash('sha256').update(token).digest('hex');
await ensureSchema();
await sql()`insert into users (email, name, roles, invite_hash, invite_expires)
  values (${email.toLowerCase()}, ${name}, ${list}, ${hash}, now() + interval '14 days')
  on conflict (email) do update set name = excluded.name, roles = excluded.roles, invite_hash = excluded.invite_hash,
    invite_expires = excluded.invite_expires, password_hash = null, totp_secret = null, totp_pending = null, backup_codes = '{}', active = true`;
console.log(`Invite for ${email} (${list.join(', ')}), valid for 14 days:\n${site.replace(/\/$/, '')}/team-portal/invite?token=${token}`);
