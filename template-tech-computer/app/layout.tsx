import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://techcomputer-recife.example'),
  title: {
    default: 'Tech Computer | Assistência de computadores em Recife',
    template: '%s | Tech Computer',
  },
  description: 'Manutenção de computadores, redes e software em Recife, com atendimento próximo para sua casa ou empresa.',
  applicationName: 'Tech Computer',
  keywords: ['assistência de computadores Recife', 'manutenção de computador Recife', 'redes Recife', 'suporte de informática Recife'],
  creator: 'Tech Computer',
  openGraph: {
    title: 'Tech Computer | Assistência de computadores em Recife',
    description: 'Tecnologia que descomplica. Manutenção, redes e software com atendimento próximo em Recife.',
    siteName: 'Tech Computer',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/opengraph-image.svg', width: 1200, height: 630, alt: 'Tech Computer — tecnologia que descomplica' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech Computer | Recife',
    description: 'Assistência de computadores, redes e software com atendimento próximo.',
    images: ['/opengraph-image.svg'],
  },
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
