import type { Metadata } from 'next';
import { CTA } from '@/components/CTA';
import { PageHero } from '@/components/PageHero';
import { ProjectCategoryCard } from '@/components/ProjectCategoryCard';
import { ProjectGallery } from '@/components/ProjectGallery';
import { SectionHeading } from '@/components/SectionHeading';
import { projectCategories } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Galerías reales de trabajos de ISASA Panamá en sistemas VRF, ductos, cuartos fríos, agua helada, ventilación, expansión directa, limpieza y mantenimiento.',
  alternates: { canonical: '/proyectos/' },
  openGraph: { url: '/proyectos/' }
};

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        eyebrow="Proyectos y experiencia"
        title="Trabajos reales organizados por categoría técnica."
        description="Explora imágenes de proyectos y trabajos realizados por ISASA Panamá en sistemas VRF, expansión directa, ductos, limpieza, cuartos fríos, agua helada, ventilación y mantenimiento."
        image="/images/hero/projects-hero.webp"
      />
      <section className="section-padding">
        <div className="container">
          <SectionHeading eyebrow="Categorías" title="Una lectura ordenada de la experiencia en campo." text="Cada categoría presenta el tipo de sistema trabajado y una galería con fotografías reales suministradas para la web corporativa." />
          <div className="project-category-grid">
            {projectCategories.map((category) => <ProjectCategoryCard key={category.slug} category={category} />)}
          </div>
        </div>
      </section>
      <section className="section-padding light-section">
        <div className="container">
          {projectCategories.map((category) => <ProjectGallery key={category.slug} category={category} />)}
        </div>
      </section>
      <CTA />
    </>
  );
}
