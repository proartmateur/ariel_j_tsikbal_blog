import rss from '@astrojs/rss';
import { config } from '../config';

export async function GET(context) {
  const today = new Date();
today.setHours(0, 0, 0, 0);
  const posts = import.meta.glob('../content/blog/*.md', { eager: true });

  const items = Object.entries(posts)
  .filter(([path, post]) => {
    const postDate = new Date(post.frontmatter.date);
    postDate.setHours(0, 0, 0, 0);
    return postDate <= today;
  })
  .map(([path, post]) => {
    const slug = path.split('/').pop().replace('.md', '');
    return {
      title: post.frontmatter.title,
      pubDate: post.frontmatter.date,
      description: post.frontmatter.excerpt || post.frontmatter.description,
      link: `/blog/${slug}/`,
    };
  });
  
  return rss({
    title: config.title,
    description: config.description,
    site: context.site,
    items: items.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate)),
    customData: `<language>es-mx</language>`,
  });
}