import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { CTA } from '@/components/CTA';
import { PageHero } from '@/components/PageHero';
import { getMapEmbedUrl, getMapUrl, getWhatsAppUrl, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Contacta a ISASA Panamá para solicitar cotizaciones de aire acondicionado, refrigeración, ductos, mantenimiento, reparación, ventilación y asesoría técnica.',
  alternates: { canonical: '/contacto/' },
  openGraph: { url: '/contacto/' }
};

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Solicita información o cotización técnica."
        description="Comparte tus datos, el tipo de servicio requerido y una breve descripción del proyecto. El equipo de ISASA Panamá revisará tu solicitud para orientarte con el siguiente paso."
        image="/images/hero/hero-main.webp"
      />

      <section className="section-padding">
        <div className="container contact-layout">
          <aside className="content-card reveal">
            <span className="eyebrow">Datos de atención</span>
            <h2 className="section-title">Canales oficiales de ISASA Panamá.</h2>
            <p>
              Puedes contactarnos por teléfono, WhatsApp o correo. Para cotizar con mayor rapidez, incluye tu nombre, teléfono, ubicación y el servicio requerido.
            </p>
            <div className="contact-list">
              <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
                <strong>WhatsApp principal</strong>
                <span>{site.whatsappDisplay}</span>
              </a>
              <a href={`mailto:${site.email}`}>
                <strong>Correo</strong>
                <span>{site.email}</span>
              </a>
              <div>
                <strong>Teléfonos</strong>
                <span>{site.phones.join(' / ')}</span>
              </div>
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                <strong>Instagram</strong>
                <span>{site.instagramHandle}</span>
              </a>
              <a href={getMapUrl()} target="_blank" rel="noreferrer">
                <strong>Dirección</strong>
                <span>{site.address}</span>
              </a>
              <div>
                <strong>Horario</strong>
                {site.schedule.map((item) => <p key={item}>{item}</p>)}
              </div>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <div className="content-card reveal map-card">
            <span className="eyebrow">Ubicación</span>
            <h2>Río Abajo, Panamá</h2>
            <p>{site.address}</p>
            <div className="map-embed" aria-label="Mapa de ubicación de ISASA Panamá en Río Abajo">
              <iframe
                title="Ubicación de ISASA Panamá en Google Maps"
                src={getMapEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href={getMapUrl()} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
              <a className="btn btn-secondary" href={getWhatsAppUrl('Hola, vengo de la web de ISASA Panamá. Deseo coordinar una visita o solicitar información.')} target="_blank" rel="noreferrer">Coordinar por WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
