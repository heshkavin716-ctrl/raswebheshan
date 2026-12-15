import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

/* Phones (760 px and narrower) get the app-style screen. Wider screens get the desktop page.
   A page without a desktop design shows the same screen in a centred column under the site header. */
export function Responsive({ mobile, children }: { mobile: ReactNode; children?: ReactNode }) {
  if (children) {
    return (
      <>
        <div className="desk-view">{children}</div>
        <div className="mobile-view">
          {mobile}
        </div>
      </>
    );
  }
  return (
    <div className="solo-view">
      <div className="desk-view">
        <SiteHeader variant="page" />
      </div>
      <div className="mobile-view">{mobile}</div>
      <div className="desk-view">
        <SiteFooter />
      </div>
    </div>
  );
}
