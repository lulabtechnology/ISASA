import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Preloader } from '@/components/Preloader';
import { Reveal } from '@/components/Reveal';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: 'ISASA Panamá | Aire acondicionado, refrigeración y ductos',
    template: '%s | ISASA Panamá'
  },
  description:
    'Ingeniería y Sistemas Acondicionados, S.A. ofrece diseño, instalación, mantenimiento y limpieza de sistemas de aire acondicionado, refrigeración y ventilación en Panamá.',
  keywords: [
    'aire acondicionado Panamá',
    'mantenimiento de aire acondicionado',
    'reparación de aire acondicionado',
    'limpieza de ductos',
    'refrigeración comercial',
    'cuartos fríos Panamá',
    'sistemas VRF Panamá',
    'ISASA Panamá'
  ],
  openGraph: {
    title: 'ISASA Panamá | Soluciones de climatización en Panamá',
    description:
      'Diseño, instalación, mantenimiento y limpieza de sistemas de aire acondicionado, refrigeración y ventilación para proyectos residenciales, comerciales e industriales.',
    url: site.domain,
    siteName: 'ISASA Panamá',
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: 'ISASA Panamá - Soluciones de climatización' }],
    locale: 'es_PA',
    type: 'website'
  },
  alternates: {
    canonical: site.domain
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Preloader />
        <Reveal />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
