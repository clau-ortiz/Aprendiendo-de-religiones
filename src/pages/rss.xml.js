import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('blog', (c) => !c.data.borrador);
  const eps = await getCollection('episodios', (c) => !c.data.borrador);

  const items = [
    ...posts.map((p) => ({
      title: p.data.titulo,
      description: p.data.resumen,
      pubDate: p.data.fecha,
      link: `/blog/${p.id}/`,
    })),
    ...eps.map((e) => ({
      title: e.data.titulo,
      description: e.data.resumen,
      pubDate: e.data.fecha,
      link: `/episodios/${e.id}/`,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'Aprendiendo de Religiones',
    description: 'Religión comparada sin dogma: videos y artículos.',
    site: context.site,
    items,
    customData: `<language>es-cl</language>`,
  });
}
