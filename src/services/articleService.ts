import type { Article, Category } from '../types';
import { mockArticles } from '../data/mockArticles';

export const articleService = {
  getAll: (): Article[] => {
    return mockArticles;
  },

  getBySlug: (slug: string): Article | undefined => {
    return mockArticles.find(article => article.slug === slug);
  },

  getByCategory: (category: Category): Article[] => {
    if (category === 'all') return mockArticles;
    return mockArticles.filter(article => article.category === category);
  },

  getFeatured: (): Article[] => {
    return mockArticles.filter(article => article.featured);
  },

  getTrending: (): Article[] => {
    return mockArticles.filter(article => article.trending);
  },

  getLatest: (limit?: number): Article[] => {
    const sorted = [...mockArticles].sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
    return limit ? sorted.slice(0, limit) : sorted;
  },

  search: (query: string): Article[] => {
    const lowerQuery = query.toLowerCase();
    return mockArticles.filter(article =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.excerpt.toLowerCase().includes(lowerQuery) ||
      article.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  },
};

