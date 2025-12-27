import { useParams, Navigate } from 'react-router-dom';
import { ArticleCard } from '../components/cards/ArticleCard';
import { articleService } from '../services/articleService';
import type { Category } from '../types';
import { categoryLabels, categoryColors } from '../utils/categoryUtils';

export const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  
  const validCategories: Category[] = ['ai', 'startups', 'software', 'gadgets', 'security', 'web3', 'future-tech'];
  
  if (!category || !validCategories.includes(category as Category)) {
    return <Navigate to="/categories" replace />;
  }

  const articles = articleService.getByCategory(category as Category);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${categoryColors[category as Category]}`}>
          {categoryLabels[category as Category]}
        </span>
        <h1 className="editorial-headline mb-4">{categoryLabels[category as Category]}</h1>
        <p className="text-editorial-gray text-lg">
          {articles.length} articles in this category
        </p>
      </div>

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

