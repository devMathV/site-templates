import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://devmathv.github.io/site-templates';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Barber | Barbearia em Recife — Corte na tesoura e na máquina',
  description: 'Cortes na tesoura e na máquina em Recife, com atendimento de família. Chame a Barber no WhatsApp e combine seu horário.',
  openGraph: {
    title: 'Barber | Barbearia em Recife',
    description: 'Seu corte, do seu jeito. Corte na tesoura ou na máquina, com atendimento de família.',
    url: siteUrl,
    siteName: 'Barber',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Barber | Barbearia em Recife', description: 'Seu corte, do seu jeito.' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
