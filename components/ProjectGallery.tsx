import Image from 'next/image';
import { getProjectImages, type ProjectCategory } from '@/lib/site';

type Props = {
  category: ProjectCategory;
  limit?: number;
};

export function ProjectGallery({ category, limit }: Props) {
  const images = getProjectImages(category.slug, category.count).slice(0, limit ?? category.count);

  return (
    <section className="gallery-block reveal" id={`galeria-${category.slug}`}>
      <div className="gallery-block__head">
        <div>
          <span className="eyebrow">Galería técnica</span>
          <h2>{category.title}</h2>
          <p>{category.description}</p>
        </div>
        <span className="gallery-count">{category.count} imágenes</span>
      </div>
      <div className="project-gallery">
        {images.map((src, index) => (
          <a href={src} target="_blank" rel="noreferrer" className="project-gallery__item" key={src} aria-label={`Abrir imagen ${index + 1} de ${category.title}`}>
            <Image src={src} alt={`${category.altBase} ${index + 1}`} fill sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw" />
          </a>
        ))}
      </div>
    </section>
  );
}
