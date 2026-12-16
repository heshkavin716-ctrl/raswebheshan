import data from '../../content/events.json';

export type EventItem = {
  slug: string;
  name: string;
  type?: string;
  status?: string;
  date?: string;
  dates?: string | null;
  time?: string;
  venue?: string | null;
  audience?: string;
  registration_opened?: string;
  summary?: string;
  note?: string;
  participants?: string;
  results?: string[] | null;
  partners?: string[] | Record<string, string[]> | null;
  sessions?: string[];
  timeline?: Record<string, string>;
  image?: string | null;
  images?: { poster?: string; gallery?: string[] };
};

export const events = data.events as unknown as EventItem[];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-12-05" becomes "5 Dec 2026". */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

/** Image paths in events.json are either site paths or bare names of the older posters. */
export function imageOf(src?: string | null) {
  if (!src) return null;
  return src.startsWith('/') ? src : `/img/m/${src}`;
}

export function whenOf(e: EventItem) {
  if (e.date) return formatDate(e.date);
  if (e.dates) return e.dates;
  return null;
}
