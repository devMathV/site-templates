import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://devmathv.github.io/site-templates/template-fresh-hair';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Fresh Hair | Salão de Beleza em Recife — Cabelo, Cor e Tratamento',
  description: 'Fresh Hair: salão elegante no Recife. Corte, coloração, mechas, tratamentos e penteados. Veja preços demonstrativos e agende pelo WhatsApp.',
  keywords: ['salão de beleza Recife', 'cabeleireiro Recife', 'corte feminino', 'coloração cabelo', 'mechas', 'tratamento capilar', 'penteado noiva'],
  authors: [{ name: 'Fresh Hair' }],
  creator: 'Fresh Hair',
  publisher: 'Fresh Hair',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Fresh Hair | Salão de Beleza em Recife',
    description: 'Seu cabelo, cuidado com intenção. Serviços profissionais no Recife. Agende pelo WhatsApp.',
    url: siteUrl,
    siteName: 'Fresh Hair',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/opengraph-image.svg`,
        width: 1200,
        height: 630,
        alt: 'Fresh Hair — Salão de Beleza em Recife',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fresh Hair | Salão de Beleza em Recife',
    description: 'Seu cabelo, cuidado com intenção. Agende pelo WhatsApp.',
    images: [`${siteUrl}/opengraph-image.svg`],
  },
  verification: {
    other: { 'google-site-verification': 'demo-placeholder' },
  },
};

export const viewport: Viewport = {
  themeColor: '#321F2D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}