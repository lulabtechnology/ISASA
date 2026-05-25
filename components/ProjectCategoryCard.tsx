import Image from 'next/image';
import Link from 'next/link';
import type { ProjectCategory } from '@/lib/site';

type Props = {
  category: ProjectCategory;
};

export function ProjectCategoryCard({ category }: Props) {
  return (
    <article className="project-category-card reveal" id={category.slug}>
      <div className="project-category-card__image">
        <Image src={category.cover} alt={category.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="project-category-card__body">
        <span>{category.subtitle}</span>
        <h3>{category.title}</h3>
        <p>{category.description}</p>
        <Link href={`/proyectos/#galeria-${category.slug}`}>Ver imágenes</Link>
      </div>
    </article>
  );
}
