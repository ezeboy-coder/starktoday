import { useState } from 'react';
import { ArticleCard } from '../components/cards/ArticleCard';
import { articleService } from '../services/articleService';
import type { Category } from '../types';
import { categoryLabels, categoryColors } from '../utils/categoryUtils';
import { Button } from '../components/ui/Button';

export const NewsFeed = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');

  const categories: Category[] = ['all', 'ai', 'startups', 'software', 'gadgets', 'security', 'web3', 'future-tech'];
  
  let articles = articleService.getByCategory(selectedCategory);
  
  if (sortBy === 'latest') {
    articles = [...articles].sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  } else {
    articles = [...articles].sort((a, b) => (b.views || 0) - (a.views || 0));
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="editorial-headline mb-4">All News</h1>
        <p className="text-editorial-gray text-lg">
          Stay informed with the latest technology news and insights
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? `${categoryColors[category]} border-2 border-current`
                  : 'bg-editorial-charcoal text-editorial-light hover:bg-editorial-gray border border-editorial-gray'
              }`}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-editorial-gray">Sort by:</span>
          <div className="flex gap-2">
            <Button
              variant={sortBy === 'latest' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSortBy('latest')}
            >
              Latest
            </Button>
            <Button
              variant={sortBy === 'popular' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSortBy('popular')}
            >
              Popular
            </Button>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      {articles.length === 0 && (
        <div className="text-center py-20">
          <p className="text-editorial-gray text-lg">No articles found in this category.</p>
        </div>
      )}
    </div>
  );
};

