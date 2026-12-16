import { Home } from '@/home/Home';
import { loadHomeSettings } from '@/lib/settings';

/* Built ahead and rebuilt shortly after the admin publishes a change. */
export const revalidate = 300;

export default async function Page() {
  return <Home settings={await loadHomeSettings()} now={new Date()} />;
}
