import { getEvent } from './events';
import { statusOf } from './home';
import { kvGet } from './db';

/* Registration forms. Each event (and "Join the chapter") uses the built-in form or a Google Form link,
   chosen in the admin. The settings are stored under "form:<slug>"; these are the starting values. */

export type Question = { key: string; label: string; required: boolean; enabled: boolean; custom?: boolean };
export type FormConfig = {
  slug: string;
  title: string;
  source: 'builtin' | 'google';
  googleUrl: string;
  /** yyyy-mm-dd, or empty when not set */
  opensAt: string;
  closesAt: string;
  alwaysOpen: boolean;
  /** Team size including the person registering; 0 when the form has no team step. */
  teamMin: number;
  teamMax: number;
  questions: Question[];
  /** Set only when a company has asked for CVs from this event. */
  cvCompany: string;
  cvDeleteOn: string;
};

export const years = ['First', 'Second', 'Third or above'] as const;

const core = (keys: string[], optional: string[] = []): Question[] => {
  const all: Record<string, string> = {
    name: 'Full name',
    email: 'Email',
    school: 'University or school',
    team: 'Team name and members',
    year: 'Year of study',
    cv: 'CV upload (shared with one company)',
  };
  return keys.map((key) => ({ key, label: all[key], required: key !== 'cv', enabled: !optional.includes(key) }));
};

/** Forms the admin lists. Vertex'26 uses a Google Form (as the design shows); the others are built in. */
export const formSlugs = ['techtrek-4', 'vertex-26', 'micromaze-3', 'join'] as const;

export function defaultForm(slug: string): FormConfig {
  if (slug === 'join') {
    return {
      slug,
      title: 'Join the chapter',
      source: 'builtin',
      googleUrl: '',
      opensAt: '',
      closesAt: '',
      alwaysOpen: true,
      teamMin: 0,
      teamMax: 0,
      questions: core(['name', 'email', 'school', 'year']),
      cvCompany: '',
      cvDeleteOn: '',
    };
  }
  const e = getEvent(slug);
  return {
    slug,
    title: e?.name ?? slug,
    source: slug === 'vertex-26' ? 'google' : 'builtin',
    googleUrl: '',
    opensAt: e?.registration_opened ?? '',
    closesAt: '',
    alwaysOpen: false,
    teamMin: 2,
    teamMax: 4,
    questions: core(['name', 'email', 'school', 'team', 'year', 'cv'], ['cv']),
    cvCompany: '',
    cvDeleteOn: '',
  };
}

export function mergeForm(slug: string, saved: Partial<FormConfig> | null): FormConfig {
  const base = defaultForm(slug);
  if (!saved) return base;
  return {
    ...base,
    ...saved,
    slug,
    questions: Array.isArray(saved.questions) && saved.questions.length ? saved.questions : base.questions,
  };
}

export async function loadForm(slug: string) {
  return mergeForm(slug, await kvGet<Partial<FormConfig>>(`form:${slug}`));
}

/* ---------- open or closed, worked out from the dates ---------- */
export type FormState = { state: 'open' | 'soon' | 'closed'; label: string };

export function formState(f: FormConfig, now: Date = new Date()): FormState {
  const day = (iso: string, end = false) => new Date(`${iso}T${end ? '23:59:59' : '00:00:00'}`);
  if (f.opensAt && now < day(f.opensAt)) return { state: 'soon', label: 'Not open yet' };
  if (f.closesAt && now > day(f.closesAt, true)) return { state: 'closed', label: 'Closed' };
  if (f.alwaysOpen) return { state: 'open', label: 'Always open' };
  const e = getEvent(f.slug);
  if (e?.status === 'registration-open') return { state: 'open', label: 'Open' };
  if (e && statusOf(e, now).tone === 'soon' && f.opensAt) return { state: 'open', label: 'Open' };
  return { state: 'closed', label: 'Closed' };
}

/* ---------- Google Form link ---------- */
export function isGoogleFormUrl(raw: string) {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== 'https:') return false;
    return (u.hostname === 'docs.google.com' && u.pathname.startsWith('/forms/')) || u.hostname === 'forms.gle';
  } catch {
    return false;
  }
}

/* ---------- checking a submission (also used by the form in the browser) ---------- */
export type Submission = {
  answers: Record<string, string>;
  members: { name: string; email: string }[];
  consent: { rules: boolean; cv: boolean };
  hasCv: boolean;
};
export type Errors = Record<string, string>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (s: unknown, max = 200) => (typeof s === 'string' ? s.trim().slice(0, max) : '');

export const cvOn = (f: FormConfig) => !!f.cvCompany && f.questions.some((q) => q.key === 'cv' && q.enabled);

export function steps(f: FormConfig) {
  const team = f.questions.some((q) => q.key === 'team' && q.enabled) && f.teamMax > 0;
  return team ? ['About you', 'Your team', 'Check and send'] : ['About you', 'Check and send'];
}

export function validate(f: FormConfig, input: Submission): { errors: Errors; clean: Submission } {
  const errors: Errors = {};
  const a: Record<string, string> = {};
  for (const q of f.questions) {
    if (!q.enabled || q.key === 'cv') continue;
    if (q.key === 'team') {
      a.team = clean(input.answers.team, 80);
      if (q.required && !a.team) errors.team = 'Add a team name.';
      continue;
    }
    const v = clean(input.answers[q.key], q.key === 'name' || q.custom ? 300 : 200);
    a[q.key] = v;
    if (q.required && !v) errors[q.key] = 'This is needed.';
    if (q.key === 'email' && v && !emailRe.test(v)) errors.email = 'Check this email address.';
    if (q.key === 'year' && v && !(years as readonly string[]).includes(v)) errors.year = 'Pick one.';
  }
  let members: { name: string; email: string }[] = [];
  if (steps(f).length === 3) {
    members = (Array.isArray(input.members) ? input.members : [])
      .slice(0, Math.max(0, f.teamMax - 1))
      .map((m) => ({ name: clean(m?.name, 120), email: clean(m?.email, 200) }))
      .filter((m) => m.name || m.email);
    if (members.length < f.teamMin - 1) errors.members = `Add at least ${f.teamMin - 1} more team member${f.teamMin - 1 === 1 ? '' : 's'}.`;
    members.forEach((m, i) => {
      if (!m.name) errors[`member${i}`] = 'Add a name.';
      else if (!emailRe.test(m.email)) errors[`member${i}`] = 'Check this email address.';
    });
  }
  if (!input.consent?.rules) errors.rules = 'Please agree to continue.';
  if (input.hasCv && !input.consent?.cv) errors.cv = `Please agree to send your CV to ${f.cvCompany || 'the company'} only.`;
  return { errors, clean: { answers: a, members, consent: { rules: !!input.consent?.rules, cv: !!input.consent?.cv }, hasCv: !!input.hasCv } };
}

/** Questions of step 1, in the admin's order (team and CV have their own places). */
export const stepOneQuestions = (f: FormConfig) => f.questions.filter((q) => q.enabled && q.key !== 'cv');
