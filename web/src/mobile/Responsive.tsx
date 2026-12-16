import type { ReactNode } from 'react';

/* The phone screen is shown at every width, in a centred column (see globals.css).
   Desktop children are accepted so the old pages keep compiling, but they are not rendered
   until a desktop design exists. */
export function Responsive({ mobile }: { mobile: ReactNode; children?: ReactNode }) {
  return <div className="mobile-view">{mobile}</div>;
}
