import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function ComingSoon({ title }: { title: string }) {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section className="soon">
          <div className="wrap">
            <span className="lbl">Coming next</span>
            <h1 className="disp">{title}</h1>
            <p>This page is not ready yet.</p>
            <Link href="/">Back to the home page</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
