import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { siteUrl } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Muthu Pandi. | Developer Portfolio', template: '%s | Muthu Pandi.' },
  description: 'Portfolio of Muthu Pandi A, a fresher software developer and aspiring freelancer based in Madurai, Tamil Nadu, India.',
};

export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#F8F9FB' }, { media: '(prefers-color-scheme: dark)', color: '#0B1120' }] };

const themeScript = `(() => { try { const saved = localStorage.getItem('mp-theme'); const theme = saved === 'light' ? 'light' : 'dark'; document.documentElement.classList.toggle('dark', theme === 'dark'); } catch { document.documentElement.classList.add('dark'); } })();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
