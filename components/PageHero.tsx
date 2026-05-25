import Image from 'next/image';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Image src={image} alt="Trabajo técnico de ISASA Panamá" fill priority sizes="100vw" />
      <div className="page-hero__overlay" />
      <div className="container page-hero__content">
        <span className="eyebrow light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
