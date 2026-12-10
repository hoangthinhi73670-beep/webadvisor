/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'WebAdvisor',

  description: 'Hosting reviews, website builder comparisons and practical guides for building your first site — from WebAdvisor.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://webadvisor.blog',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Hosting Reviews',
      slug: 'hosting-reviews',
      description: 'Hosting Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Website Guides',
      slug: 'web-guides',
      description: 'Website Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Web Tools',
      slug: 'web-tools',
      description: 'Web Tools articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Site Speed Guides',
      slug: 'site-speed-guides',
      description: 'Site Speed Guides articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Website Security',
      slug: 'website-security',
      description: 'Website Security articles and buying advice',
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
