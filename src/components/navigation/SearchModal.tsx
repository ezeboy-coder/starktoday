import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { articleService } from '../../services/articleService';
import type { Article } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Article[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim()) {
      setResults(articleService.search(query));
    } else {
      setResults([]);
    }
  }, [query]);

  const handleArticleClick = (slug: string) => {
    navigate(`/article/${slug}`);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-editorial-dark/95 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full max-w-2xl z-50 px-4"
          >
            <div className="bg-editorial-charcoal border border-editorial-gray rounded-xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-4 p-4 border-b border-editorial-gray">
                <Search className="w-5 h-5 text-editorial-gray" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search articles..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-editorial-light placeholder-editorial-gray focus:outline-none"
                />
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-editorial-gray transition-colors"
                >
                  <X className="w-5 h-5 text-editorial-light" />
                </button>
              </div>
              
              {query && (
                <div className="max-h-96 overflow-y-auto">
                  {results.length > 0 ? (
                    <div className="p-2">
                      {results.map((article) => (
                        <button
                          key={article.id}
                          onClick={() => handleArticleClick(article.slug)}
                          className="w-full text-left p-4 rounded-lg hover:bg-editorial-gray transition-colors"
                        >
                          <h3 className="font-semibold text-editorial-light mb-1">
                            {article.title}
                          </h3>
                          <p className="text-sm text-editorial-gray line-clamp-1">
                            {article.excerpt}
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-editorial-gray">
                      No results found for "{query}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

