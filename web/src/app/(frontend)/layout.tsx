import type { Metadata, Viewport } from 'next';
import { Archivo, Caladea, DM_Serif_Display, Inter, Instrument_Serif, Space_Mono } from 'next/font/google';
import { siteName } from '@/lib/site';
import './globals.css';
import './mobile.css';
import './hardcover.css';
import './hcpages.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });

// Hardcover fonts: titles, book-style headings, labels, body text and form/admin text.
const dms = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--f-dms' });
const ins = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--f-ins' });
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--f-mono' });
const cal = Caladea({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--f-cal' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--f-inter' });

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: 'Robotics and automation, built at IIT.',
};

export const viewport: Viewport = { themeColor: '#0f0f0f', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={[archivo, dms, ins, mono, cal, inter].map((f) => f.variable).join(' ')}>
      <body>{children}</body>
    </html>
  );
}
