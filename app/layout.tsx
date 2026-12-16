import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { CONFIG } from '@/lib/config';
import { img } from '@/lib/asset';
import './globals.css';

const OG = `${CONFIG.SITE_URL}/assets/img/og.jpg`;

export const metadata: Metadata = {
  title: 'Dezembro Engelux: descontos de até R$ 18 mil no seu apê',
  description: 'Última oportunidade de comprar com a tabela 2026. Conheça as condições de fim de ano para conquistar seu apartamento Engelux em São Paulo: Terranoá, Aura e Solaris.',
  /* endereço provisório fica fora do buscador; ligue NEXT_PUBLIC_INDEXAR=true no domínio final */
  robots: CONFIG.INDEXAR ? undefined : { index: false, follow: false },
  icons: { icon: { url: img('favicon.svg'), type: 'image/svg+xml' } },
  openGraph: {
    type: 'website', siteName: 'Engelux', locale: 'pt_BR', url: `${CONFIG.SITE_URL}/`,
    title: 'Tem conquistas que fazem a vida inteira brilhar · Engelux',
    description: 'Dezembro com descontos de até R$ 18 mil* e a última oportunidade com a tabela 2026.',
    images: [{ url: OG, type: 'image/jpeg', width: 1200, height: 630, alt: 'Tem conquistas que fazem a vida inteira brilhar. Descontos de até R$ 18 mil e última oportunidade com a tabela 2026. Engelux.' }],
  },
  twitter: { card: 'summary_large_image', images: [OG] },
};
export const viewport: Viewport = { themeColor: '#1D1427', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* marca que há JavaScript antes da primeira pintura: sem isso, as entradas animadas ficariam ocultas para quem não tem JS */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.className='js'" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
