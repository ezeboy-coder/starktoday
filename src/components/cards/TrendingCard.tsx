import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import type { Article } from '../../types';
import { formatRelativeTime } from '../../utils/dateUtils';

interface TrendingCardProps {
  article: Article;
  index: number;
}

export const TrendingCard = ({ article, index }: TrendingCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/article/${article.slug}`} className="flex gap-4 p-4 rounded-lg hover:bg-editorial-charcoal transition-colors">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-editorial-gray flex items-center justify-center font-bold text-accent">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-editorial-light mb-1 group-hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h4>
          <div className="flex items-center gap-2 text-xs text-editorial-gray">
            <TrendingUp className="w-3 h-3" />
            <span>{formatRelativeTime(article.publishedAt)}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

