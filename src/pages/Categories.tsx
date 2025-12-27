import { Link } from 'react-router-dom';
import { ArticleCard } from '../components/cards/ArticleCard';
import { articleService } from '../services/articleService';
import type { Category } from '../types';
import { categoryLabels, categoryColors } from '../utils/categoryUtils';

export const Categories = () => {
  const categories: Category[] = ['ai', 'startups', 'software', 'gadgets', 'security', 'web3', 'future-tech'];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="editorial-headline mb-4">Categories</h1>
        <p className="text-editorial-gray text-lg">
          Explore technology news by category
        </p>
      </div>

      <div className="space-y-20">
        {categories.map((category) => {
          const articles = articleService.getByCategory(category);
          return (
            <section key={category}>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <h2 className={`editorial-subheadline ${categoryColors[category]}`}>
                    {categoryLabels[category]}
                  </h2>
                  <span className="text-editorial-gray">
                    {articles.length} articles
                  </span>
                </div>
                <Link
                  to={`/categories/${category}`}
                  className="text-accent hover:text-accent-dark transition-colors font-medium"
                >
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.slice(0, 3).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

