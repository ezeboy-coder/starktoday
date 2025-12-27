import { TrendingCard } from '../components/cards/TrendingCard';
import { ArticleCard } from '../components/cards/ArticleCard';
import { articleService } from '../services/articleService';
import { TrendingUp } from 'lucide-react';

export const Trending = () => {
  const trendingArticles = articleService.getTrending();
  const popularArticles = [...articleService.getAll()]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 6);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-8 h-8 text-accent" />
          <h1 className="editorial-headline">Trending</h1>
        </div>
        <p className="text-editorial-gray text-lg">
          The most talked-about stories in technology right now
        </p>
      </div>

      {/* Trending List */}
      <section className="mb-20">
        <h2 className="editorial-subheadline mb-8">Trending Now</h2>
        <div className="bg-editorial-charcoal rounded-2xl p-6 space-y-2">
          {trendingArticles.map((article, index) => (
            <TrendingCard key={article.id} article={article} index={index} />
          ))}
        </div>
      </section>

      {/* Most Popular */}
      <section>
        <h2 className="editorial-subheadline mb-8">Most Popular</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
};


