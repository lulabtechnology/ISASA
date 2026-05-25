import Image from 'next/image';
import Link from 'next/link';
import { getMapUrl, getWhatsAppUrl, navItems, services, site } from '@/lib/site';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src={site.logo} alt="ISASA Panamá" width={260} height={156} />
          <p>
            Soluciones de diseño, instalación, mantenimiento y limpieza de sistemas de aire acondicionado, refrigeración y ventilación para clientes residenciales, comerciales e industriales.
          </p>
          <a className="footer-whatsapp" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">Contactar por WhatsApp</a>
        </div>
        <div>
          <h3>Navegación</h3>
          <ul className="footer-links">
            {navItems.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3>Servicios</h3>
          <ul className="footer-links footer-links--services">
            {services.map((service) => <li key={service.slug}><Link href={`/servicios/${service.slug}/`}>{service.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3>Contacto</h3>
          <ul className="footer-contact">
            <li><strong>Teléfonos:</strong> {site.phones.join(' / ')}</li>
            <li><strong>WhatsApp:</strong> {site.whatsappDisplay}</li>
            <li><strong>Correo:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><strong>Instagram:</strong> <a href={site.instagramUrl} target="_blank" rel="noreferrer">{site.instagramHandle}</a></li>
            <li><strong>Dirección:</strong> <a href={getMapUrl()} target="_blank" rel="noreferrer">{site.address}</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {site.legalName} · Todos los derechos reservados.</span>
        <a href="https://www.lulabtech.com/" target="_blank" rel="noreferrer">Desarrollado por LulabTech</a>
      </div>
    </footer>
  );
}
