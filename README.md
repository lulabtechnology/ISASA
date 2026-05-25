# ISASA Panamá - Web corporativa

Web corporativa para Ingeniería y Sistemas Acondicionados, S.A. desarrollada en Next.js para publicar en GitHub y Vercel.

## Instalación local

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Build para Vercel

```bash
npm run build
```

El proyecto está configurado con `output: 'export'` y `images.unoptimized` para ser compatible con despliegues estáticos y Vercel.

## Estructura principal

- `app/`: páginas principales y subpáginas.
- `components/`: header, footer, preloader, formularios y bloques reutilizables.
- `lib/site.ts`: datos del sitio, servicios, categorías de proyectos, FAQs y datos de contacto.
- `public/brand`: logo y favicon.
- `public/images`: imágenes optimizadas en WebP, organizadas por categoría de trabajo.

## Contacto

El formulario prepara el mensaje para el correo `servicios@isasapanama.com` y también ofrece contacto directo por WhatsApp.
