import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { langOf } from '../i18n/ui';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft && langOf(data) === 'en'))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: 'mrsalih.top',
    description: 'Independent reporting on technology, AI and digital trends.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>en</language>',
  });
}
