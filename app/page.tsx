import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CTA } from '@/components/CTA';
import { ProjectCategoryCard } from '@/components/ProjectCategoryCard';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { getWhatsAppUrl, projectCategories, services, site } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/' }
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg">
          <Image src="/images/hero/hero-main.webp" alt="Sistema de aire acondicionado instalado por ISASA Panamá" fill priority sizes="100vw" />
        </div>
        <div className="container hero__content">
          <div className="hero__copy reveal">
            <span className="eyebrow light">{site.slogan}</span>
            <h1>Tu proyecto <span>en buenas manos.</span></h1>
            <p>
              {site.name} ofrece diseño, instalación, mantenimiento, reparación, limpieza de ductos, refrigeración y ventilación para proyectos residenciales, comerciales e industriales en Panamá.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={getWhatsAppUrl('Hola, vengo de la web de ISASA Panamá y deseo solicitar información para mi proyecto.')} target="_blank" rel="noreferrer">Solicitar información</a>
              <Link className="btn btn-ghost-light" href="/proyectos/">Ver proyectos</Link>
            </div>
            <div className="hero__stats">
              <div className="hero-stat"><strong>2010</strong><span>Empresa fundada</span></div>
              <div className="hero-stat"><strong>+8</strong><span>Áreas técnicas</span></div>
              <div className="hero-stat"><strong>Panamá</strong><span>Atención nacional</span></div>
            </div>
          </div>
          <div className="hero__panel reveal">
            <div className="hero-photo hero-photo--one">
              <Image src="/images/hero/hero-secondary.webp" alt="Instalación de ductos de aire acondicionado" fill sizes="45vw" />
            </div>
            <div className="hero-photo hero-photo--two">
              <Image src="/images/hero/hero-tertiary.webp" alt="Cuarto frío trabajado por ISASA Panamá" fill sizes="38vw" />
            </div>
            <div className="hero-photo hero-photo--three">
              <Image src="/images/projects/sistemas-vrf/sistemas-vrf-03.webp" alt="Sistema VRF instalado" fill sizes="24vw" />
            </div>
            <div className="hero-badge"><strong>HVAC</strong><span>Diseño, instalación y mantenimiento técnico</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-strip__inner reveal">
          <div className="trust-item"><span>Especialidad</span><strong>Aire acondicionado, refrigeración y ventilación</strong></div>
          <div className="trust-item"><span>Clientes</span><strong>Residencial, comercial e industrial</strong></div>
          <div className="trust-item"><span>Prioridad</span><strong>Ejecución, mantenimiento y ductos</strong></div>
          <div className="trust-item"><span>Contacto</span><strong>{site.whatsappDisplay} · {site.email}</strong></div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container split-grid">
          <div className="image-stack reveal">
            <div className="image-stack__main">
              <Image src="/images/hero/about-team.webp" alt="Equipo técnico de ISASA Panamá realizando mantenimiento" fill sizes="(max-width: 1080px) 100vw, 45vw" />
            </div>
            <div className="image-stack__small">
              <Image src="/images/projects/agua-helada/agua-helada-04.webp" alt="Trabajo en equipo de agua helada" fill sizes="(max-width: 1080px) 55vw, 28vw" />
            </div>
          </div>
          <div className="reveal">
            <span className="eyebrow">Sobre ISASA Panamá</span>
            <h2 className="section-title">Ingeniería aplicada a soluciones de climatización confiables.</h2>
            <p className="lead-text">
              Somos una empresa panameña especializada en servicios de calidad en acondicionamiento de aire para clientes residenciales, comerciales e industriales. Trabajamos con eficiencia, honestidad y puntualidad para orientar al cliente hacia soluciones óptimas, confiables y ajustadas a sus necesidades.
            </p>
            <ul className="check-list">
              <li>Equipo profesional enfocado en calidad técnica y cumplimiento.</li>
              <li>Experiencia en instalación, mantenimiento, refrigeración, ventilación y limpieza de ductos.</li>
              <li>Conocimientos en sistemas Inverter, Multi V LG, VRV Daikin, refrigerantes, cuartos fríos y normas LEED.</li>
            </ul>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/nosotros/">Conocer la empresa</Link>
              <Link className="btn btn-secondary" href="/servicios/">Ver servicios</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <SectionHeading eyebrow="Servicios técnicos" title="Soluciones completas para climatización, refrigeración y ventilación." text="Ordenamos los servicios principales según el tipo de necesidad: diseño, ejecución, mantenimiento, limpieza de ductos, refrigeración, VRF, agua helada, ventilación e inspecciones técnicas." />
          <div className="service-grid">
            {services.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
          <div className="center-actions reveal">
            <Link className="btn btn-primary" href="/servicios/">Ver todos los servicios</Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <SectionHeading eyebrow="Proyectos y trabajos" title="Galerías reales organizadas por categoría técnica." text="Las imágenes del sitio están divididas por tipo de trabajo para que el visitante entienda la experiencia de Ingeniería y Sistemas Acondicionados S.A. en campo: ductos, VRF, expansión directa, cuartos fríos, limpieza, mantenimiento, agua helada y ventilación." />
          <div className="project-category-grid">
            {projectCategories.map((category) => <ProjectCategoryCard key={category.slug} category={category} />)}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
