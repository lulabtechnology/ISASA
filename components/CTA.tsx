import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/site';

export function CTA() {
  return (
    <section className="cta-section reveal">
      <div className="cta-section__content">
        <span className="eyebrow light">Cotizaciones y asesoría técnica</span>
        <h2>Conversemos sobre el sistema que necesita tu proyecto.</h2>
        <p>Envíanos el tipo de servicio, ubicación y datos de contacto. El equipo de ISASA Panamá revisará tu solicitud para orientarte con el siguiente paso.</p>
        <div className="hero-actions">
          <a className="btn btn-white" href={getWhatsAppUrl('Hola, vengo de la web de ISASA Panamá y deseo solicitar una cotización técnica.')} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>
          <Link className="btn btn-ghost-light" href="/contacto/">Ir a contacto</Link>
        </div>
      </div>
    </section>
  );
}
