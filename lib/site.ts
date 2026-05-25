export const site = {
  name: 'Ingeniería y Sistemas Acondicionados, S.A.',
  shortName: 'ISASA Panamá',
  domain: 'https://www.isasapanama.com',
  legalName: 'Ingeniería y Sistemas Acondicionados, S.A.',
  slogan: 'Soluciones de aire acondicionado de calidad en Panamá',
  heroClaim: 'Tu proyecto en buenas manos',
  email: 'servicios@isasapanama.com',
  phones: ['214-9097', '214-3652'],
  whatsappDisplay: '+507 6086-3424',
  whatsappNumber: '50760863424',
  instagramHandle: '@isasapanama',
  instagramUrl: 'https://www.instagram.com/isasapanama/',
  address: 'Río Abajo, calle 7, galera color gris, frente a Unicola, Panamá',
  mapQuery: 'Río Abajo calle 7 galera color gris frente a Unicola Panamá',
  schedule: ['Lunes a viernes: 7:30 a.m. a 4:30 p.m.', 'Sábados: 7:30 a.m. a 11:30 a.m.', 'Domingos: cerrado'],
  founded: '2010',
  logo: '/brand/logo-isasa.png',
  ogImage: '/og-isasa.jpg'
};

export const navItems = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros/', label: 'Nosotros' },
  { href: '/servicios/', label: 'Servicios' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/contacto/', label: 'Contacto' }
];

export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  short: string;
  description: string;
  image: string;
  highlights: string[];
  process: string[];
  projectSlugs: string[];
  seoKeywords: string[];
};

export const services: Service[] = [
  {
    slug: 'diseno-instalacion',
    title: 'Diseño e instalación de aire acondicionado',
    eyebrow: 'Proyectos residenciales, comerciales e industriales',
    short: 'Diseñamos e instalamos sistemas de acondicionamiento de aire y refrigeración con criterio técnico, eficiencia y seguimiento profesional.',
    description:
      'ISASA Panamá acompaña proyectos desde la asesoría inicial hasta la ejecución en campo, integrando equipos, distribución de ductos, selección de capacidades y coordinación técnica para lograr sistemas confiables y adecuados al uso real del espacio.',
    image: '/images/projects/ductos-aire-acondicionado/ductos-aire-acondicionado-02.webp',
    highlights: ['Diseño de sistemas de climatización', 'Instalaciones para comercios e industrias', 'Ejecución técnica con personal capacitado', 'Orientación para seleccionar soluciones eficientes'],
    process: ['Revisión de necesidad y condiciones del área', 'Propuesta técnica según el tipo de proyecto', 'Instalación, coordinación y pruebas de funcionamiento', 'Entrega con recomendaciones de uso y mantenimiento'],
    projectSlugs: ['ductos-aire-acondicionado', 'expansion-directa', 'sistemas-vrf'],
    seoKeywords: ['instalación de aire acondicionado en Panamá', 'diseño de sistemas de aire acondicionado', 'climatización comercial']
  },
  {
    slug: 'mantenimiento-reparacion',
    title: 'Mantenimiento y reparación de sistemas HVAC',
    eyebrow: 'Continuidad operativa y cuidado preventivo',
    short: 'Realizamos mantenimientos preventivos y correctivos para sistemas de aire acondicionado, refrigeración y ventilación.',
    description:
      'El mantenimiento técnico ayuda a conservar el rendimiento, reducir fallas y extender la vida útil de los equipos. Atendemos equipos residenciales, comerciales e industriales con puntualidad, diagnóstico y ejecución responsable.',
    image: '/images/projects/mantenimiento/mantenimiento-04.webp',
    highlights: ['Mantenimiento preventivo y correctivo', 'Diagnóstico de fallas', 'Reparación de equipos y componentes', 'Atención a sistemas de ventilación y refrigeración'],
    process: ['Evaluación del equipo y revisión de condiciones', 'Limpieza, ajuste y verificación operativa', 'Reparación o recomendación técnica cuando aplica', 'Reporte de hallazgos y próximos cuidados'],
    projectSlugs: ['mantenimiento', 'agua-helada', 'expansion-directa'],
    seoKeywords: ['mantenimiento de aire acondicionado Panamá', 'reparación de aire acondicionado', 'mantenimiento HVAC']
  },
  {
    slug: 'limpieza-ductos',
    title: 'Limpieza y descontaminación de ductos',
    eyebrow: 'Calidad de aire interior',
    short: 'Limpiamos y descontaminamos ductos de aire acondicionado para mejorar la higiene del sistema y el flujo de aire.',
    description:
      'La limpieza de ductos es clave en espacios donde la calidad del aire, el confort y la higiene operativa importan. ISASA Panamá trabaja con procedimientos orientados a retirar acumulaciones, suciedad y contaminantes en ductos y componentes asociados.',
    image: '/images/projects/limpieza-ductos/limpieza-ductos-05.webp',
    highlights: ['Limpieza de ductos de aire acondicionado', 'Descontaminación de sistemas', 'Atención a comercios, oficinas e industrias', 'Mejora del flujo y la higiene del aire'],
    process: ['Inspección del sistema de ductos', 'Protección del área de trabajo', 'Limpieza técnica de tramos y componentes', 'Revisión final de condiciones visibles y recomendaciones'],
    projectSlugs: ['limpieza-ductos', 'ductos-aire-acondicionado'],
    seoKeywords: ['limpieza de ductos Panamá', 'descontaminación de ductos', 'calidad de aire interior']
  },
  {
    slug: 'refrigeracion-cuartos-frios',
    title: 'Refrigeración y cuartos fríos',
    eyebrow: 'Soluciones para conservación y operación comercial',
    short: 'Desarrollamos trabajos de refrigeración y cuartos fríos para clientes que requieren control de temperatura confiable.',
    description:
      'Los cuartos fríos y sistemas de refrigeración requieren instalación cuidadosa, componentes adecuados y mantenimiento constante. ISASA Panamá atiende proyectos donde el control de temperatura es parte crítica de la operación.',
    image: '/images/projects/cuartos-frios/cuartos-frios-02.webp',
    highlights: ['Trabajos en cuartos fríos', 'Sistemas de refrigeración comercial', 'Instalación y revisión de componentes', 'Soporte para continuidad de operación'],
    process: ['Levantamiento del área y necesidad térmica', 'Revisión de equipos y componentes', 'Instalación o intervención técnica', 'Pruebas de funcionamiento y recomendaciones de mantenimiento'],
    projectSlugs: ['cuartos-frios'],
    seoKeywords: ['cuartos fríos Panamá', 'refrigeración comercial', 'mantenimiento de refrigeración']
  },
  {
    slug: 'sistemas-vrf-vrv',
    title: 'Sistemas VRF, VRV y Multi V',
    eyebrow: 'Tecnología para climatización eficiente',
    short: 'Trabajamos con sistemas de volumen variable de refrigerante y soluciones Multi V para proyectos de mayor exigencia técnica.',
    description:
      'La empresa cuenta con conocimientos en diseño, instalación y arranque de equipos Multi V LG, además de experiencia en diseño e instalación de equipos VRV Daikin y sistemas de volumen variable de refrigerante para proyectos comerciales e industriales.',
    image: '/images/projects/sistemas-vrf/sistemas-vrf-03.webp',
    highlights: ['Sistemas VRF y VRV', 'Equipos Multi V LG', 'Diseño e instalación con criterio técnico', 'Soluciones para proyectos de múltiples zonas'],
    process: ['Evaluación de carga y distribución por zonas', 'Definición de equipos y recorridos técnicos', 'Instalación y conexión de unidades', 'Arranque, revisión y recomendaciones de operación'],
    projectSlugs: ['sistemas-vrf'],
    seoKeywords: ['sistemas VRF Panamá', 'sistemas VRV Daikin', 'Multi V LG Panamá']
  },
  {
    slug: 'agua-helada-chillers',
    title: 'Equipos de agua helada y chillers',
    eyebrow: 'Atención a sistemas de mayor capacidad',
    short: 'Realizamos trabajos técnicos en equipos de agua helada para instalaciones que requieren climatización robusta y estable.',
    description:
      'Los sistemas de agua helada y chillers demandan experiencia en diagnóstico, intervención, mantenimiento y coordinación técnica. ISASA Panamá atiende trabajos de campo para mantener la confiabilidad de estos equipos.',
    image: '/images/projects/agua-helada/agua-helada-04.webp',
    highlights: ['Trabajos en equipos de agua helada', 'Mantenimiento de chillers', 'Revisión de bombas, tuberías y componentes', 'Soporte para sistemas comerciales e industriales'],
    process: ['Inspección de componentes principales', 'Diagnóstico técnico del sistema', 'Ejecución del mantenimiento o reparación', 'Verificación de operación y condiciones finales'],
    projectSlugs: ['agua-helada'],
    seoKeywords: ['chillers Panamá', 'equipos de agua helada', 'mantenimiento de chillers']
  },
  {
    slug: 'ventilacion-extraccion',
    title: 'Ventilación y extracción de cocinas',
    eyebrow: 'Manejo de aire en áreas operativas',
    short: 'Instalamos y atendemos soluciones de ventilación y extracción para cocinas y áreas que requieren manejo adecuado de aire.',
    description:
      'La extracción y ventilación en cocinas comerciales ayuda a controlar calor, vapores y aire cargado. ISASA Panamá ejecuta trabajos con campanas, ductos, extractores y componentes de apoyo según la necesidad del espacio.',
    image: '/images/projects/ventilacion-extraccion/ventilacion-extraccion-05.webp',
    highlights: ['Extracción para cocinas', 'Ductos y campanas', 'Ventilación en áreas comerciales', 'Sistemas de apoyo para confort y seguridad operativa'],
    process: ['Evaluación de la zona de cocina o área operativa', 'Definición del recorrido de extracción y ventilación', 'Instalación de ductos, campanas o equipos', 'Pruebas de funcionamiento y revisión de flujo'],
    projectSlugs: ['ventilacion-extraccion', 'ductos-aire-acondicionado'],
    seoKeywords: ['extracción de cocinas Panamá', 'ventilación comercial', 'ductos para cocina']
  },
  {
    slug: 'inspecciones-asesorias',
    title: 'Inspecciones y asesorías técnicas',
    eyebrow: 'Diagnóstico antes de decidir',
    short: 'Orientamos a clientes residenciales, comerciales e industriales para elegir la solución adecuada antes de invertir.',
    description:
      'Una revisión técnica puede evitar compras equivocadas, fallas recurrentes o sistemas mal dimensionados. ISASA Panamá asesora con enfoque honesto, profesional y orientado a soluciones eficientes y confiables.',
    image: '/images/hero/about-team.webp',
    highlights: ['Inspección de equipos y áreas', 'Asesoría técnica para proyectos', 'Recomendaciones de mantenimiento', 'Orientación para soluciones eficientes'],
    process: ['Visita o revisión inicial', 'Identificación de necesidades y condiciones técnicas', 'Recomendación de alcance', 'Cotización o propuesta cuando aplica'],
    projectSlugs: ['mantenimiento', 'sistemas-vrf', 'cuartos-frios'],
    seoKeywords: ['asesoría de aire acondicionado Panamá', 'inspección HVAC', 'diagnóstico de climatización']
  }
];

export type ProjectCategory = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  cover: string;
  count: number;
  altBase: string;
};

export const projectCategories: ProjectCategory[] = [
  {
    slug: 'sistemas-vrf',
    title: 'Sistemas VRF / VRV',
    subtitle: 'Equipos de volumen variable de refrigerante',
    description: 'Instalaciones y trabajos técnicos en sistemas VRF, VRV y Multi V para proyectos con múltiples zonas y alta exigencia operativa.',
    cover: '/images/projects/sistemas-vrf/sistemas-vrf-03.webp',
    count: 8,
    altBase: 'Sistema VRF instalado por ISASA Panamá'
  },
  {
    slug: 'expansion-directa',
    title: 'Sistemas de expansión directa',
    subtitle: 'Unidades condensadoras y equipos tipo paquete',
    description: 'Trabajos en equipos de expansión directa para soluciones comerciales, residenciales e industriales.',
    cover: '/images/projects/expansion-directa/expansion-directa-03.webp',
    count: 11,
    altBase: 'Sistema de expansión directa trabajado por ISASA Panamá'
  },
  {
    slug: 'ductos-aire-acondicionado',
    title: 'Instalación de ductos',
    subtitle: 'Distribución de aire acondicionado',
    description: 'Instalación de ductos metálicos y ductos de poliuretano para distribución eficiente de aire en espacios comerciales e industriales.',
    cover: '/images/projects/ductos-aire-acondicionado/ductos-aire-acondicionado-02.webp',
    count: 9,
    altBase: 'Instalación de ductos de aire acondicionado por ISASA Panamá'
  },
  {
    slug: 'limpieza-ductos',
    title: 'Limpieza de ductos',
    subtitle: 'Descontaminación y calidad de aire',
    description: 'Limpieza y descontaminación de ductos de aire acondicionado para mejorar higiene, flujo de aire y condiciones interiores.',
    cover: '/images/projects/limpieza-ductos/limpieza-ductos-05.webp',
    count: 5,
    altBase: 'Limpieza de ductos realizada por ISASA Panamá'
  },
  {
    slug: 'cuartos-frios',
    title: 'Cuartos fríos',
    subtitle: 'Refrigeración comercial e industrial',
    description: 'Trabajos en cuartos fríos, evaporadores, unidades condensadoras y componentes de refrigeración para conservación de productos.',
    cover: '/images/projects/cuartos-frios/cuartos-frios-02.webp',
    count: 10,
    altBase: 'Cuarto frío trabajado por ISASA Panamá'
  },
  {
    slug: 'agua-helada',
    title: 'Equipos de agua helada',
    subtitle: 'Chillers, tuberías y componentes',
    description: 'Mantenimiento y trabajos técnicos en equipos de agua helada para instalaciones que demandan climatización robusta.',
    cover: '/images/projects/agua-helada/agua-helada-04.webp',
    count: 6,
    altBase: 'Trabajo en equipo de agua helada por ISASA Panamá'
  },
  {
    slug: 'ventilacion-extraccion',
    title: 'Ventilación y extracción',
    subtitle: 'Cocinas y manejo de aire',
    description: 'Instalación y trabajos en sistemas de ventilación, campanas y extracción para cocinas comerciales y áreas operativas.',
    cover: '/images/projects/ventilacion-extraccion/ventilacion-extraccion-05.webp',
    count: 5,
    altBase: 'Sistema de ventilación y extracción trabajado por ISASA Panamá'
  },
  {
    slug: 'mantenimiento',
    title: 'Mantenimiento de equipos',
    subtitle: 'Atención preventiva y correctiva',
    description: 'Mantenimiento, limpieza, revisión y reparación de equipos de aire acondicionado y componentes de climatización.',
    cover: '/images/projects/mantenimiento/mantenimiento-04.webp',
    count: 5,
    altBase: 'Mantenimiento de aire acondicionado realizado por ISASA Panamá'
  }
];

export const certifications = [
  'Presentación de nuevos equipos y tecnologías ofrecida por York',
  'Nuevos refrigerantes ofrecidos por Carrier',
  'Buenas prácticas en instalación y mantenimiento de cuartos fríos',
  'Sistemas Inverter ofrecido por LG',
  'Diseño e interpretación de diagramas eléctricos',
  'Diseño, instalación y arranque de equipos Multi V LG',
  'Diseño e instalación de equipos VRV Daikin',
  'Conocimientos en diseño e instalaciones con normas LEED'
];

export const values = [
  { title: 'Honestidad', text: 'Compromiso con un servicio responsable, claro y orientado a la calidad.' },
  { title: 'Trabajo en equipo', text: 'Coordinación técnica basada en respeto, cooperación y responsabilidad compartida.' },
  { title: 'Puntualidad', text: 'Enfoque en cumplir tiempos, requisitos y compromisos pactados con el cliente.' },
  { title: 'Profesionalismo', text: 'Equipo técnico e ingenieros con capacidad para brindar soluciones adecuadas.' },
  { title: 'Respeto', text: 'Trato justo, cortés y oportuno para cada cliente y cada proyecto.' }
];

export const faqs = [
  {
    question: '¿Atienden proyectos fuera de Ciudad de Panamá?',
    answer: 'Sí. ISASA Panamá atiende clientes a nivel nacional, según el tipo de proyecto, alcance técnico y disponibilidad de coordinación.'
  },
  {
    question: '¿Qué información necesitan para preparar una cotización?',
    answer: 'Como mínimo se requiere nombre, teléfono de contacto, tipo de servicio solicitado, ubicación del proyecto y una descripción del problema o necesidad. Cuando sea posible, las fotos del área o equipo ayudan a orientar mejor la solicitud.'
  },
  {
    question: '¿Trabajan con clientes residenciales, comerciales e industriales?',
    answer: 'Sí. La empresa atiende proyectos residenciales, comerciales e industriales en aire acondicionado, refrigeración y ventilación.'
  },
  {
    question: '¿Realizan mantenimiento preventivo y correctivo?',
    answer: 'Sí. Se realizan mantenimientos preventivos para reducir fallas y mantenimientos correctivos cuando el sistema ya presenta problemas de operación.'
  },
  {
    question: '¿Pueden revisar ductos, cuartos fríos, VRF o equipos de agua helada?',
    answer: 'Sí. ISASA Panamá cuenta con experiencia en ductos, cuartos fríos, sistemas VRF/VRV, Multi V, expansión directa, ventilación y equipos de agua helada.'
  }
];

export function getProjectImages(slug: string, count: number) {
  return Array.from({ length: count }, (_, index) => `/images/projects/${slug}/${slug}-${String(index + 1).padStart(2, '0')}.webp`);
}

export function getWhatsAppUrl(message = 'Hola, vengo de la web y deseo solicitar información sobre un servicio de ISASA Panamá.') {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getMapUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
}

export function getMapEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
}
