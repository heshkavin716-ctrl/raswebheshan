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
};

export const stories = data.stories as Story[];
export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
