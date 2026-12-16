import type { Metadata } from 'next';
import { RegisterPage } from '@/forms/RegisterPage';
import { loadForm } from '@/lib/forms';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Join RAS' };

export default async function Page() {
  return <RegisterPage form={await loadForm('join')} />;
}
