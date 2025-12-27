import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Eye, ArrowLeft } from 'lucide-react';
import { articleService } from '../services/articleService';
import { ArticleContent } from '../components/article/ArticleContent';
import { ShareButtons } from '../components/article/ShareButtons';
import { ArticleCard } from '../components/cards/ArticleCard';
import { formatDate } from '../utils/dateUtils';
import { categoryLabels, categoryColors } from '../utils/categoryUtils';
import { Button } from '../components/ui/Button';

export const ArticlePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? articleService.getBySlug(slug) : undefined;

  if (!article) {
    return <Navigate to="/404" replace />;
  }

  const relatedArticles = articleService
    .getByCategory(article.category)
    .filter(a => a.id !== article.id)
    .slice(0, 3);

  return (
    <article className="min-h-screen">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <Link to="/news">
          <Button variant="ghost" size="sm" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to News
          </Button>
        </Link>
      </div>

      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh] mb-12">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-editorial-dark via-editorial-dark/50 to-transparent" />
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          {/* Category & Meta */}
          <div className="mb-6">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${categoryColors[article.category]}`}>
              {categoryLabels[article.category]}
            </span>
            <h1 className="editorial-headline mb-6 text-editorial-light">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-editorial-gray mb-6">
              <div className="flex items-center gap-2">
                {article.author.avatar && (
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-10 h-10 rounded-full"
                  />
                )}
                <span className="font-medium text-editorial-light">{article.author.name}</span>
              </div>
              <span>•</span>
              <time>{formatDate(article.publishedAt)}</time>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{article.readTime} min read</span>
              </div>
              {article.views && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{article.views.toLocaleString()} views</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Article Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-lg max-w-none mb-12"
          >
            <ArticleContent article={article} />
          </motion.div>

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-editorial-charcoal border border-editorial-gray rounded-full text-sm text-editorial-light"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Share Buttons */}
          <ShareButtons article={article} />

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="mt-20 pt-12 border-t border-editorial-gray">
              <h2 className="editorial-subheadline mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((relatedArticle) => (
                  <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
};


