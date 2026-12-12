import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts, postHref, readingTime } from '@/lib/posts';
import { site } from '@/lib/site';
import { url } from '@/lib/url';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  const baseUrl = context.site ?? new URL('https://zyyo666.github.io');

  return rss({
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    site: new URL(url('/'), baseUrl),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: url(postHref(post)),
      categories: post.data.tags,
      customData: `<language>zh-cn</language><readingTime>${readingTime(post.body)} min</readingTime>`,
    })),
    customData: `<language>zh-cn</language><generator>${site.name}.blog</generator>`,
  });
}
