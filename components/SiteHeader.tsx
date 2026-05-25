import Image from 'next/image';
import Link from 'next/link';
import { getWhatsAppUrl, navItems, site } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="container top-strip__inner">
          <span>Atención a nivel nacional</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">WhatsApp {site.whatsappDisplay}</a>
        </div>
      </div>
      <div className="container nav-shell">
        <Link className="brand" href="/" aria-label="Ir al inicio de ISASA Panamá">
          <Image src={site.logo} alt="ISASA Panamá" width={210} height={128} priority />
        </Link>
        <input className="nav-toggle" type="checkbox" id="nav-toggle" aria-label="Abrir menú" />
        <label className="nav-button" htmlFor="nav-toggle" aria-hidden="true">
          <span />
          <span />
          <span />
        </label>
        <nav className="main-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <a className="header-cta" href={getWhatsAppUrl('Hola, vengo de la web de ISASA Panamá y deseo solicitar una cotización.')} target="_blank" rel="noreferrer">
          Solicitar cotización
        </a>
      </div>
    </header>
  );
}
