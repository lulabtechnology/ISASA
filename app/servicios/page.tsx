import type { Metadata } from 'next';
import { CTA } from '@/components/CTA';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { services } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Servicios de diseño, instalación, mantenimiento, reparación, limpieza de ductos, refrigeración, VRF, agua helada, ventilación e inspecciones técnicas en Panamá.',
  alternates: { canonical: '/servicios/' },
  openGraph: { url: '/servicios/' }
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Aire acondicionado, refrigeración y ventilación con enfoque técnico."
        description="Conoce los servicios de ISASA Panamá para proyectos residenciales, comerciales e industriales: diseño, ejecución, mantenimiento, reparación, ductos, cuartos fríos, VRF, agua helada, ventilación y asesoría."
        image="/images/hero/hero-secondary.webp"
      />
      <section className="section-padding">
        <div className="container">
          <SectionHeading eyebrow="Soluciones por necesidad" title="Servicios organizados para cotizar, ejecutar y mantener sistemas confiables." text="Cada servicio cuenta con una subpágina para explicar el alcance, las ventajas y las imágenes relacionadas con ese tipo de trabajo." />
          <div className="service-grid">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
