import { kvGet, kvSet } from './db';

/* Email through Resend. The site's own cap is 80 emails a day; anything over that waits in a queue
   and goes out the next day (see /api/cron/daily). */

export const DAILY_CAP = 80;
type Mail = { to: string; subject: string; text: string };

const today = () => new Date().toISOString().slice(0, 10);

async function deliver(m: Mail) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.MAIL_FROM ?? 'IEEE RAS of IIT <onboarding@resend.dev>', to: [m.to], subject: m.subject, text: m.text }),
  });
  return res.ok;
}

export async function sendMail(m: Mail): Promise<'sent' | 'queued' | 'off'> {
  if (!process.env.RESEND_API_KEY) return 'off';
  const used = (await kvGet<number>(`mail:${today()}`)) ?? 0;
  if (used >= DAILY_CAP) {
    const q = (await kvGet<Mail[]>('mail:queue')) ?? [];
    await kvSet('mail:queue', [...q, m]);
    return 'queued';
  }
  await kvSet(`mail:${today()}`, used + 1);
  return (await deliver(m)) ? 'sent' : 'off';
}

/** Sends queued mail while today's cap allows. */
export async function flushQueue() {
  if (!process.env.RESEND_API_KEY) return 0;
  const q = (await kvGet<Mail[]>('mail:queue')) ?? [];
  let used = (await kvGet<number>(`mail:${today()}`)) ?? 0;
  const left: Mail[] = [];
  let sent = 0;
  for (const m of q) {
    if (used >= DAILY_CAP || !(await deliver(m))) left.push(m);
    else {
      used++;
      sent++;
    }
  }
  await kvSet('mail:queue', left);
  await kvSet(`mail:${today()}`, used);
  return sent;
}
