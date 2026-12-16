import data from '../../content/news.json';

export type Story = {
  slug: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  image?: string;
  badge?: string;
  event?: string;
  /** How the story appears on the home page: the three cards in order of rank. */
  home?: { rank: number; tag: string; hot?: boolean; title: string; blurb: string; image: string; fit: 'cover' | 'contain' };
};

export const stories = data.stories as Story[];
export const getStory = (slug: string) => stories.find((s) => s.slug === slug);

export const homeStories = () => stories.filter((s) => s.home).sort((a, b) => a.home!.rank - b.home!.rank);
