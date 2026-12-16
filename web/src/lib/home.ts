import { type EventItem, events, formatDate } from './events';

/* What the home page shows. The admin changes these settings; the defaults below are the
   starting point and the fallback when nothing has been saved. */

export type SectionKey = 'nextup' | 'events' | 'contents' | 'shelf' | 'band' | 'stats' | 'backed';
export type Story = { id: string; title: string; image: string; href: string; enabled: boolean };
export type HomeSponsor = { id: string; name: string; enabled: boolean; logo?: string };
export type HomeSettings = {
  /** "auto" picks the soonest event with registration open; otherwise an event slug. */
  featured: string;
  stories: Story[];
  /** Sections 3 to 9, in order. "Latest news" is always first and is not listed. */
  sections: { key: SectionKey; enabled: boolean }[];
  sponsors: HomeSponsor[];
};

export const sectionLabels: Record<SectionKey, string> = {
  nextup: 'Next up',
  events: 'Latest events',
  contents: 'Contents (quick links)',
  shelf: 'The shelf',
  band: 'Event names band',
  stats: 'Stats',
  backed: 'Backed by and Partner with us',
};

export const defaultHome: HomeSettings = {
  featured: 'auto',
  stories: [
    { id: 'results', title: 'Results', image: '/img/e/micromaze3_poster.jpg', href: '/news/micromaze-3-winners', enabled: true },
    { id: 'techtrek-iv', title: 'TechTrek IV', image: '/img/m/gen-techtrek4-art.svg', href: '/news/techtrek-iv-registration', enabled: true },
    { id: 'vertex-26', title: "Vertex'26", image: '/img/e/vertex26_poster.jpg', href: '/news/vertex-26-partner-thanks', enabled: true },
    { id: 'photos', title: 'Photos', image: '/img/m/techtrek2.jpg', href: '/events', enabled: true },
    { id: 'team', title: 'Team', image: '/img/m/tracktion.jpg', href: '/about/team', enabled: true },
  ],
  sections: (['nextup', 'events', 'contents', 'shelf', 'band', 'stats', 'backed'] as SectionKey[]).map((key) => ({ key, enabled: true })),
  sponsors: ['Tronic.lk', 'VXL Education', 'Anka Technology', 'GAFE', 'Virtusa', 'WSO2', 'Aussizz Group', 'Zone24x7'].map((name) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    name,
    enabled: true,
  })),
};

/** Keeps saved settings usable: unknown keys are dropped and new defaults are added. */
export function mergeHome(saved: Partial<HomeSettings> | null | undefined): HomeSettings {
  if (!saved) return defaultHome;
  const keys = defaultHome.sections.map((s) => s.key);
  const sections = [
    ...(saved.sections ?? []).filter((s) => keys.includes(s.key)),
    ...defaultHome.sections.filter((d) => !(saved.sections ?? []).some((s) => s.key === d.key)),
  ];
  return {
    featured: typeof saved.featured === 'string' ? saved.featured : defaultHome.featured,
    stories: Array.isArray(saved.stories) ? saved.stories : defaultHome.stories,
    sections,
    sponsors: Array.isArray(saved.sponsors) ? saved.sponsors : defaultHome.sponsors,
  };
}

/* ---------- events ---------- */

/** The day an event starts or was held: its date, or the last day of its timeline. */
export function eventDate(e: EventItem): string | undefined {
  if (e.date) return e.date;
  if (e.timeline) return Object.values(e.timeline).sort().at(-1);
  return undefined;
}

export type Tone = 'open' | 'soon' | 'done' | 'none';
export type Status = { label: string; tone: Tone; line: string };

/** Always worked out from the dates and fields, never written by hand. */
export function statusOf(e: EventItem, now: Date = new Date()): Status {
  if (e.status === 'registration-open') {
    return { label: 'Registration open', tone: 'open', line: e.dates || eventDate(e) ? 'Registration open' : 'Registration open · dates soon' };
  }
  const d = eventDate(e);
  if (d && new Date(`${d}T23:59:59`) >= now) return { label: 'Coming up', tone: 'soon', line: 'Coming up' };
  if (e.results?.length) return { label: 'Results out', tone: 'done', line: 'Event over · results out' };
  if (d) return { label: 'Results coming soon', tone: 'done', line: 'Event over · results coming soon' };
  return { label: '', tone: 'none', line: '' };
}

export function featuredEvent(featured: string, now: Date = new Date()): EventItem {
  if (featured !== 'auto') {
    const picked = events.find((e) => e.slug === featured);
    if (picked) return picked;
  }
  const open = events
    .filter((e) => e.status === 'registration-open')
    .sort((a, b) => (eventDate(a) ?? a.registration_opened ?? '9').localeCompare(eventDate(b) ?? b.registration_opened ?? '9'));
  if (open[0]) return open[0];
  const upcoming = events.filter((e) => statusOf(e, now).tone === 'soon');
  return upcoming[0] ?? latestEvents(1)[0];
}

/** The newest events that have a picture, newest first. */
export function latestEvents(n: number): EventItem[] {
  const key = (e: EventItem) => eventDate(e) ?? e.registration_opened ?? '';
  return events
    .filter((e) => e.image || e.images?.poster)
    .sort((a, b) => key(b).localeCompare(key(a)))
    .slice(0, n);
}

/** A poster for cards: the real picture when there is one, otherwise the generated art without lettering. */
export function posterOf(e: EventItem): string {
  const src = e.images?.poster ?? e.image ?? '';
  if (!src) return '/img/m/gen-techtrek4-art.svg';
  const path = src.startsWith('/') ? src : `/img/m/${src}`;
  return path === '/img/m/gen-techtrek4.svg' ? '/img/m/gen-techtrek4-art.svg' : path;
}

/** For a generated poster, the oldest real poster of the same series. */
export function plateOf(e: EventItem): { src: string; caption: string; alt: string } {
  if (!(e as { image_is_generated?: boolean }).image_is_generated) {
    return { src: posterOf(e), caption: `${e.name} poster.`, alt: `${e.name} poster` };
  }
  const older = events.filter((o) => o.type === e.type && o !== e && o.image && !(o as { image_is_generated?: boolean }).image_is_generated).at(-1);
  const series = seriesOf(e);
  return {
    src: older ? posterOf(older) : posterOf(e),
    caption: older ? `From an earlier ${series}.` : `${e.name}.`,
    alt: older ? `Poster from an earlier ${series}` : `${e.name} poster`,
  };
}

export const seriesOf = (e: EventItem) => e.name.replace(/\s+([IVX]+|\d+(\.\d+)?)$/, '');

/** "IV" for TechTrek IV, "3" for MicroMaze 3.0, "'26" for Vertex'26. */
export function numeralOf(e: EventItem) {
  const roman = /\s([IVX]+)$/.exec(e.name);
  if (roman) return roman[1];
  const num = /\s(\d+)(\.\d+)?$/.exec(e.name);
  if (num) return num[1];
  const yr = /'(\d{2})$/.exec(e.name);
  return yr ? `’${yr[1]}` : '';
}

export const kickerOf = (e: EventItem) =>
  (e.type ?? '')
    .replace(/\s*\(.*?\)/g, '')
    .replace(/\s+(day|competition|series)$/i, '')
    .trim();

const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function shortDate(iso: string) {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} ${shortMonths[m - 1]}`;
}

export const whoOf = (e: EventItem) => (e.audience && /member/i.test(e.audience) ? 'Members' : (e.audience ?? ''));

export type Box = { b: string; s: string };
/** The three small boxes in "Next up". An event with a future start date gets a live countdown instead. */
export function boxesOf(e: EventItem, now: Date = new Date()): { countdownTo?: string; boxes: Box[] } {
  const d = eventDate(e);
  if (d && e.date && new Date(`${d}T${e.time ? '09:00' : '00:00'}:00`) > now) {
    return { countdownTo: `${d}T09:00:00`, boxes: [] };
  }
  const reg = e as EventItem & { registered?: number; participants?: string | number };
  const boxes: Box[] = [];
  if (e.status === 'registration-open') {
    if (e.registration_opened) boxes.push({ b: shortDate(e.registration_opened), s: 'Opened' });
    if (whoOf(e)) boxes.push({ b: whoOf(e), s: 'Who' });
    boxes.push({ b: d ? shortDate(d) : 'Soon', s: 'Dates' });
    return { boxes };
  }
  if (d) boxes.push({ b: shortDate(d), s: 'Held' });
  if (reg.registered) boxes.push({ b: String(reg.registered), s: 'Registered' });
  if (reg.participants && !Number.isNaN(Number(reg.participants))) boxes.push({ b: String(reg.participants), s: 'Took part' });
  return { boxes };
}

export const leadOf = (e: EventItem) => {
  if (e.status === 'registration-open') {
    const who = whoOf(e) === 'Members' ? 'RAS members' : (e.audience ?? 'everyone');
    return `Registration is open for ${who}. Dates to be announced here first.`;
  }
  return e.summary ?? [e.type, e.venue].filter(Boolean).join(' · ');
};

export const registerHref = (e: EventItem) => `/events/${e.slug}/register`;

export { formatDate };
