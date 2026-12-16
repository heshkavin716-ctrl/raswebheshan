import { registerFor, registerMeta } from '@/forms/registerRoute';

/* Reads the form settings on every visit, so a switch in the admin shows straight away. */
export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export const generateMetadata = async ({ params }: Props) => registerMeta((await params).slug);

export default async function Page({ params }: Props) {
  return registerFor((await params).slug);
}
