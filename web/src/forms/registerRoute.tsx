import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getEvent } from '@/lib/events';
import { formSlugs, loadForm } from '@/lib/forms';
import { RegisterPage } from './RegisterPage';

export const registerMeta = (slug: string): Metadata => {
  const e = getEvent(slug);
  return { title: e ? `Register for ${e.name}` : 'Register' };
};

export async function registerFor(slug: string) {
  const event = getEvent(slug);
  if (!event || !(formSlugs as readonly string[]).includes(slug)) notFound();
  return <RegisterPage form={await loadForm(slug)} event={event} />;
}
