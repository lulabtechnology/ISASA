import Image from 'next/image';
import Link from 'next/link';
import type { Service } from '@/lib/site';

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card reveal">
      <div className="service-card__image">
        <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="service-card__body">
        <span>{service.eyebrow}</span>
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        <Link href={`/servicios/${service.slug}/`}>Ver detalle</Link>
      </div>
    </article>
  );
}
