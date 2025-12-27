import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Eye } from 'lucide-react';
import type { Article } from '../../types';
import { formatRelativeTime } from '../../utils/dateUtils';
import { categoryColors, categoryLabels } from '../../utils/categoryUtils';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export const ArticleCard = ({ article, featured = false }: ArticleCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`group relative overflow-hidden rounded-xl bg-editorial-charcoal 
        border border-editorial-gray card-hover ${featured ? 'md:col-span-2' : ''}`}
    >
      <Link to={`/article/${article.slug}`} className="block">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-editorial-dark via-transparent to-transparent" />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[article.category]}`}>
              {categoryLabels[article.category]}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className={`font-bold text-editorial-light mb-3 group-hover:text-accent transition-colors ${
            featured ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
          }`}>
            {article.title}
          </h3>
          
          <p className="text-editorial-gray mb-4 line-clamp-2">
            {article.excerpt}
          </p>
          
          <div className="flex items-center justify-between text-sm text-editorial-gray">
            <div className="flex items-center gap-4">
              <span className="font-medium text-editorial-light">{article.author.name}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.readTime} min
              </span>
              {article.views && (
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {article.views.toLocaleString()}
                </span>
              )}
            </div>
            <time className="text-xs">{formatRelativeTime(article.publishedAt)}</time>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

