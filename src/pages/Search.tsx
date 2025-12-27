import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { ArticleCard } from '../components/cards/ArticleCard';
import { articleService } from '../services/articleService';
import { Input } from '../components/ui/Input';

export const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState(articleService.search(query));

  useEffect(() => {
    if (query) {
      setSearchParams({ q: query });
      setResults(articleService.search(query));
    } else {
      setSearchParams({});
      setResults([]);
    }
  }, [query, setSearchParams]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto mb-12">
        <h1 className="editorial-headline mb-4">Search</h1>
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-editorial-gray" />
          <Input
            type="text"
            placeholder="Search articles, topics, or keywords..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 text-lg"
            autoFocus
          />
        </div>
      </div>

      {query && (
        <div>
          <p className="text-editorial-gray mb-6">
            {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
          </p>
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-editorial-gray text-lg mb-4">
                No articles found matching your search.
              </p>
              <p className="text-editorial-gray">
                Try different keywords or browse our categories.
              </p>
            </div>
          )}
        </div>
      )}

      {!query && (
        <div className="text-center py-20">
          <SearchIcon className="w-16 h-16 text-editorial-gray mx-auto mb-4" />
          <p className="text-editorial-gray text-lg">
            Start typing to search for articles
          </p>
        </div>
      )}
    </div>
  );
};


