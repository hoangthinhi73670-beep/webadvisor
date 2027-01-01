/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'WebAdvisor',

  description: 'Hosting reviews, website builder comparisons and practical guides for building your first site — from WebAdvisor.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://webadvisor.blog',

  contactEmail: 'info@webadvisor.blog',

  categories: [
    {
      id: 'category-1',
      name: 'Hosting Reviews',
      slug: 'hosting-reviews',
      description: 'Hosting reviewed on speed, support and renewal price',
    },
    {
      id: 'category-2',
      name: 'Builder Comparisons',
      slug: 'builder-comparisons',
      description: 'Site builders compared head to head',
    },
    {
      id: 'category-3',
      name: 'Web Guides',
      slug: 'web-guides',
      description: 'Getting a site up without the rabbit holes',
    },
    {
      id: 'category-4',
      name: 'Web Tools',
      slug: 'web-tools',
      description: 'The tools worth adding to your stack',
    },
    {
      id: 'category-5',
      name: 'Speed Guides',
      slug: 'site-speed-guides',
      description: 'Faster sites with measurable wins',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
