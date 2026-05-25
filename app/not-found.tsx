import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="container content-card">
        <span className="eyebrow">Página no encontrada</span>
        <h1 className="section-title">No encontramos la sección solicitada.</h1>
        <p>Regresa al inicio para navegar por los servicios, proyectos y datos de contacto de ISASA Panamá.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/">Volver al inicio</Link>
          <Link className="btn btn-secondary" href="/contacto/">Ir a contacto</Link>
        </div>
      </div>
    </section>
  );
}
