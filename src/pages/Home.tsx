import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { ArticleCard } from '../components/cards/ArticleCard';
import { TrendingCard } from '../components/cards/TrendingCard';
import { articleService } from '../services/articleService';
import { Button } from '../components/ui/Button';
import type { Category } from '../types';
import { categoryLabels } from '../utils/categoryUtils';

export const Home = () => {
  const featuredArticles = articleService.getFeatured();
  const latestArticles = articleService.getLatest(6);
  const trendingArticles = articleService.getTrending();
  const topStory = featuredArticles[0];
  const otherFeatured = featuredArticles.slice(1, 3);

  const categories: Category[] = ['ai', 'startups', 'software', 'gadgets', 'security', 'web3', 'future-tech'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {topStory && (
        <section className="container mx-auto px-4 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            <Link to={`/article/${topStory.slug}`} className="block group">
              <div className="relative h-[60vh] md:h-[70vh] rounded-2xl overflow-hidden">
                <img
                  src={topStory.image}
                  alt={topStory.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-editorial-dark via-editorial-dark/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <div className="max-w-4xl">
                    <span className="inline-block px-4 py-2 mb-4 bg-accent/20 text-accent rounded-full text-sm font-semibold">
                      BREAKING NEWS
                    </span>
                    <h1 className="editorial-headline text-white mb-4 group-hover:text-accent transition-colors">
                      {topStory.title}
                    </h1>
                    <p className="text-xl text-editorial-light mb-6 line-clamp-2">
                      {topStory.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-editorial-light">
                      <span className="font-medium">{topStory.author.name}</span>
                      <span className="text-editorial-gray">•</span>
                      <span>{new Date(topStory.publishedAt).toLocaleDateString()}</span>
                      <span className="text-editorial-gray">•</span>
                      <span>{topStory.readTime} min read</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </section>
      )}

      {/* Featured Articles Grid */}
      {otherFeatured.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="editorial-subheadline mb-8">Featured Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherFeatured.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Trending Section */}
      {trendingArticles.length > 0 && (
        <section className="container mx-auto px-4 py-12 bg-editorial-charcoal/50 rounded-2xl my-12">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-6 h-6 text-accent" />
            <h2 className="editorial-subheadline">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trendingArticles.slice(0, 6).map((article, index) => (
              <TrendingCard key={article.id} article={article} index={index} />
            ))}
          </div>
        </section>
      )}

      {/* Latest News */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="editorial-subheadline">Latest News</h2>
          <Link to="/news">
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Category Highlights */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="editorial-subheadline mb-8">Explore by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((category) => {
            const categoryArticles = articleService.getByCategory(category);
            const latest = categoryArticles[0];
            return (
              <Link
                key={category}
                to={`/categories/${category}`}
                className="group relative h-48 rounded-xl overflow-hidden bg-editorial-charcoal border border-editorial-gray hover:border-accent transition-all"
              >
                {latest && (
                  <img
                    src={latest.image}
                    alt={category}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-editorial-dark to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-white group-hover:text-accent transition-colors">
                    {categoryLabels[category]}
                  </h3>
                  <p className="text-xs text-editorial-gray mt-1">
                    {categoryArticles.length} articles
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center bg-gradient-to-r from-accent/10 to-primary-500/10 rounded-2xl p-12 border border-accent/20"
        >
          <h2 className="editorial-subheadline mb-4">Stay Updated</h2>
          <p className="text-editorial-gray mb-8 max-w-xl mx-auto">
            Get the latest tech news delivered straight to your inbox. No spam, just quality journalism.
          </p>
          <Link to="/newsletter">
            <Button size="lg">
              Subscribe to Newsletter <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

