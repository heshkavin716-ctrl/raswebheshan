# Free plan limits

Read from the providers' pages on 13 December 2026. Limits change, so check again before launch.

## Limits

| Service | Free allowance | When it runs out |
| --- | --- | --- |
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | 100 GB data transfer, 1M function calls, 4 CPU-hours, 5,000 image transforms a month; 100 deploys a day; cron once a day; request body 4.5 MB | Not billed; features pause, up to 30 days |
| [Neon](https://neon.com/pricing) | 1 GB storage and 100 compute-hours per project a month; 5 GB egress; sleeps after 5 min; 6-hour restore window | Database suspended until next month; data kept |
| [Cloudinary](https://cloudinary.com/pricing) | 25 credits a month (1 credit = 1 GB storage, 1 GB bandwidth or 1,000 transforms); 3 users; 10 MB per image or file ([compare](https://cloudinary.com/pricing/compare-plans)); PDF delivery blocked by default | Not stated |
| [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) | 10 GB; 1M writes and 10M reads a month; free egress | Billed per use; adding R2 goes through a checkout |
| [Resend](https://resend.com/pricing) | 3,000 emails a month, **100 a day**; 3 domains; 30 days of logs | You are prompted to upgrade; whether sending stops is not stated |

Decided 13 December: files go to Cloudinary, so R2 is not used. Email is capped at 80 a day, with the rest queued.

## Vercel Pro

[$20 a month per developer seat](https://vercel.com/pricing), with $20 of usage included; viewer seats are free. Usage above the credit is billed.

The [terms](https://vercel.com/legal/terms) (section 4) limit Hobby to "personal or non-commercial use". Sponsorship is not mentioned either way, so upgrading before public launch, as planned, is the safe course.

## What this changes

1. **Scheduled publishing and daily jobs:** Hobby cron runs once a day. During testing, run jobs by hand; use per-minute cron after the Pro upgrade.
2. **CV uploads:** must go straight to the file store, since 5 MB is over the 4.5 MB request limit.
3. **Images:** serve them through Cloudinary, not Vercel's image service. Cap uploads at 10 MB and resize large phone photos.
4. **Email:** 100 a day could run out when registration opens for a big event. Queue confirmations, or pay for that month.
5. **Backups:** Neon only restores the last 6 hours. Export **daily** (the plan says weekly).
6. **Database hours:** keep public pages static and do not ping database pages every few minutes, or Neon never sleeps.
7. **Staging privacy:** Hobby has no password protection. Use Vercel's login protection.
8. **GitHub:** Hobby cannot connect to an organization's repository, and this one is under `RAS-IIT`. Deploy staging from a computer with the Vercel command-line tool.

## Alert thresholds

Look at each dashboard weekly. At **70%** of any allowance, find the cause. At **90%**, reduce use or upgrade. Turn on the provider's usage emails where it has them.
