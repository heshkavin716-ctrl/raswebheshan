export const siteName = 'IEEE RAS of IIT';

/** Search engines may index the site only when it is explicitly marked as production. */
export function isIndexable(siteEnv: string | undefined = process.env.SITE_ENV): boolean {
  return siteEnv === 'production';
}
