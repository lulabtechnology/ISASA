import type { Metadata } from 'next';
import Image from 'next/image';
import { CTA } from '@/components/CTA';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { certifications, site, values } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'Conoce la historia, misión, visión, valores y respaldo técnico de Ingeniería y Sistemas Acondicionados, S.A. en Panamá.',
  alternates: { canonical: '/nosotros/' },
  openGraph: { url: '/nosotros/' }
};

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre nosotros"
        title="Una empresa panameña especializada en climatización desde 2010."
        description="ISASA Panamá trabaja con clientes residenciales, comerciales e industriales, orientando cada proyecto con eficiencia, honestidad, puntualidad y criterio técnico."
        image="/images/hero/about-team.webp"
      />

      <section className="section-padding">
        <div className="container split-grid">
          <div className="reveal">
            <span className="eyebrow">Quiénes somos</span>
            <h2 className="section-title">Soluciones óptimas para necesidades reales de confort, operación y eficiencia.</h2>
            <p className="lead-text">
              Somos una empresa panameña especializada en servicios de calidad en acondicionamiento de aire. Contamos con un equipo profesional que garantiza eficiencia, honestidad y puntualidad en cada proyecto. Nos enfocamos en asesorar a nuestros clientes para ofrecer soluciones que satisfagan sus necesidades técnicas y de confort.
            </p>
            <ul className="check-list">
              <li>Atención a clientes residenciales, comerciales e industriales.</li>
              <li>Servicios de aire acondicionado, refrigeración y ventilación.</li>
              <li>Orientación técnica para soluciones eficientes y confiables.</li>
            </ul>
          </div>
          <div className="image-stack reveal">
            <div className="image-stack__main">
              <Image src="/images/projects/sistemas-vrf/sistemas-vrf-03.webp" alt="Sistema VRF trabajado por ISASA Panamá" fill sizes="(max-width: 1080px) 100vw, 45vw" />
            </div>
            <div className="image-stack__small">
              <Image src="/images/projects/mantenimiento/mantenimiento-02.webp" alt="Trabajo técnico de mantenimiento" fill sizes="(max-width: 1080px) 55vw, 28vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <SectionHeading eyebrow="Misión y visión" title="Un equipo técnico orientado al servicio, la eficiencia y la confianza." />
          <div className="mission-grid">
            <article className="content-card reveal">
              <h2>Misión</h2>
              <p>
                Somos un equipo de profesionales dedicados a prestar el mejor servicio y ejecución de proyectos de aire acondicionado, refrigeración y ventilación. Atendemos de manera eficiente a clientes residenciales, comerciales e industriales, con honestidad y orientación para que cada cliente obtenga una solución óptima de confort mediante equipos y diseños eficientes y confiables.
              </p>
            </article>
            <article className="content-card reveal">
              <h2>Visión</h2>
              <p>
                Ser una empresa enfocada en educar y orientar a nuestros clientes, ofreciendo soluciones eficientes y oportunas en aire acondicionado, refrigeración y ventilación. Buscamos mantener confiabilidad y reconocimiento en nuestros servicios y proyectos, consolidándonos como una empresa líder en soluciones de climatización y manejo de aire.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <SectionHeading eyebrow="Valores" title="La forma en que trabajamos también es parte del servicio." text="Cada valor guía la atención al cliente, la coordinación interna y la ejecución técnica en campo." />
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card reveal" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <SectionHeading eyebrow="Respaldo técnico" title="Capacidades y conocimientos que fortalecen cada proyecto." text="La experiencia de ISASA Panamá incluye actualización técnica en equipos, refrigerantes, sistemas eléctricos, sistemas inverter, Multi V, VRV y buenas prácticas de instalación y mantenimiento." />
          <div className="cert-grid">
            {certifications.map((item, index) => (
              <article className="cert-card reveal" key={item}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
