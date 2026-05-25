import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTA } from '@/components/CTA';
import { PageHero } from '@/components/PageHero';
import { ProjectGallery } from '@/components/ProjectGallery';
import { SectionHeading } from '@/components/SectionHeading';
import { getWhatsAppUrl, projectCategories, services } from '@/lib/site';

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
    keywords: service.seoKeywords,
    alternates: { canonical: `/servicios/${service.slug}/` },
    openGraph: {
      title: service.title,
      description: service.short,
      url: `/servicios/${service.slug}/`,
      images: [{ url: service.image, alt: service.title }]
    }
  };
}

export default function ServicioDetallePage({ params }: PageProps) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) notFound();

  const relatedCategories = projectCategories.filter((category) => service.projectSlugs.includes(category.slug));

  return (
    <>
      <PageHero eyebrow={service.eyebrow} title={service.title} description={service.short} image={service.image} />

      <section className="section-padding">
        <div className="container service-detail-grid">
          <div className="content-card reveal">
            <span className="eyebrow">Alcance del servicio</span>
            <h2 className="section-title">Solución técnica orientada al resultado del proyecto.</h2>
            <p>{service.description}</p>
            <ul className="check-list">
              {service.highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="hero-actions">
              <a className="btn btn-primary" href={getWhatsAppUrl(`Hola, vengo de la web de ISASA Panamá y deseo solicitar información sobre ${service.title}.`)} target="_blank" rel="noreferrer">Cotizar este servicio</a>
              <Link className="btn btn-secondary" href="/contacto/">Formulario de contacto</Link>
            </div>
          </div>
          <div className="service-detail-image reveal">
            <Image src={service.image} alt={service.title} fill sizes="(max-width: 1080px) 100vw, 43vw" />
          </div>
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <SectionHeading eyebrow="Proceso de atención" title="Una ruta clara para revisar, ejecutar y orientar la solución." />
          <ol className="process-list reveal">
            {service.process.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
      </section>

      {relatedCategories.length > 0 && (
        <section className="section-padding">
          <div className="container">
            <SectionHeading eyebrow="Trabajos relacionados" title="Imágenes reales vinculadas a este servicio." text="Las galerías permiten mostrar la experiencia de ISASA Panamá con fotografías de campo, organizadas por categoría técnica." />
            {relatedCategories.map((category) => <ProjectGallery key={category.slug} category={category} limit={4} />)}
          </div>
        </section>
      )}

      <CTA />
    </>
  );
}
