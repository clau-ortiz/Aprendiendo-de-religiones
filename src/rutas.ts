// Definición central de las rutas temáticas.
// Si agregas o cambias una ruta aquí, actualiza también
// el enum en src/content/config.ts y las opciones en public/admin/config.yml
export const rutas = [
  {
    slug: 'origenes',
    no: '01',
    nombre: 'Orígenes de lo divino',
    descripcion: 'Del politeísmo al monoteísmo: cómo cambió la idea de dios.',
  },
  {
    slug: 'mas-alla',
    no: '02',
    nombre: 'El alma y el más allá',
    descripcion: 'Reencarnación, samsara, resurrección y otras respuestas.',
  },
  {
    slug: 'ritual',
    no: '03',
    nombre: 'Ritual y símbolo',
    descripcion: 'Por qué repetimos gestos y qué significan realmente.',
  },
  {
    slug: 'textos',
    no: '04',
    nombre: 'Textos y traducción',
    descripcion: 'Qué dicen las fuentes y qué se pierde al leerlas hoy.',
  },
] as const;

export type RutaSlug = (typeof rutas)[number]['slug'];

export const rutaPorSlug = (slug: string) =>
  rutas.find((r) => r.slug === slug);
