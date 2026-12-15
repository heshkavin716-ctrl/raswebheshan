import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { siteName } from '@/lib/site';
import './globals.css';
import './mobile.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: 'Robotics and automation, built at IIT.',
};

export const viewport: Viewport = { themeColor: '#0f0f0f', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
