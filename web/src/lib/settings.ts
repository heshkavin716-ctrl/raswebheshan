import { type HomeSettings, defaultHome, mergeHome } from './home';
import { kvGet } from './db';

/* Home page settings live in two copies: a draft the admin edits, and the published copy the
   public page reads. Nothing changes on the site until Publish. */

export const HOME_DRAFT = 'home:draft';
export const HOME_PUBLISHED = 'home:published';

export async function loadHomeSettings(): Promise<HomeSettings> {
  return mergeHome(await kvGet<HomeSettings>(HOME_PUBLISHED));
}

export async function loadHomeDraft(): Promise<{ draft: HomeSettings; hasDraft: boolean }> {
  const draft = await kvGet<HomeSettings>(HOME_DRAFT);
  if (draft) return { draft: mergeHome(draft), hasDraft: true };
  return { draft: mergeHome(await kvGet<HomeSettings>(HOME_PUBLISHED)) ?? defaultHome, hasDraft: false };
}
