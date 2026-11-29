import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Site Templates — Modelos prontos para Next.js',
    template: '%s | Site Templates',
  },
  description: 'Coleção de templates institucionais prontos para Next.js App Router + TypeScript. Exportação estática para GitHub Pages.',
  applicationName: 'Site Templates',
  keywords: ['nextjs template', 'react template', 'site institucional', 'github pages', 'typescript'],
  creator: 'devMathV',
  openGraph: {
    title: 'Site Templates — Modelos prontos para Next.js',
    description: 'Templates de vitrine digital, site comercial local, portfólio e site institucional.',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#17344a',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}