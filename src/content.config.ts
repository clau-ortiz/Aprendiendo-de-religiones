import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const RUTAS = ['origenes', 'mas-alla', 'ritual', 'textos'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    fecha: z.coerce.date(),
    ruta: z.enum(RUTAS),
    portada: z.string().optional(),
    minutos: z.number().default(5),
    borrador: z.boolean().default(false),
  }),
});

const episodios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/episodios' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    fecha: z.coerce.date(),
    ruta: z.enum(RUTAS),
    youtubeId: z.string(),
    numero: z.number().optional(),
    duracion: z.string().optional(),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { blog, episodios };
