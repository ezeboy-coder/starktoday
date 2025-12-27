import type { Article, ContentBlock } from '../../types';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

interface ArticleContentProps {
  article: Article;
}

export const ArticleContent = ({ article }: ArticleContentProps) => {
  const renderContentBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={index} className="editorial-body mb-6 text-editorial-light">
            {block.content}
          </p>
        );
      
      case 'heading':
        const headingClass = `editorial-subheadline mb-4 mt-8 text-editorial-light ${
          block.level === 1 ? 'text-4xl' : block.level === 2 ? 'text-3xl' : 'text-2xl'
        }`;
        if (block.level === 1) {
          return <h1 key={index} className={headingClass}>{block.content}</h1>;
        } else if (block.level === 2) {
          return <h2 key={index} className={headingClass}>{block.content}</h2>;
        } else {
          return <h3 key={index} className={headingClass}>{block.content}</h3>;
        }
      
      case 'code':
        return (
          <div key={index} className="my-6 rounded-lg overflow-hidden bg-editorial-charcoal border border-editorial-gray">
            <div className="px-4 py-2 bg-editorial-gray text-xs text-editorial-light font-mono">
              {block.language}
            </div>
            <SyntaxHighlighter
              language={block.language}
              style={vscDarkPlus}
              customStyle={{ margin: 0, borderRadius: '0 0 0.5rem 0.5rem', padding: '1rem' }}
            >
              {block.code}
            </SyntaxHighlighter>
          </div>
        );
      
      case 'quote':
        return (
          <blockquote
            key={index}
            className="border-l-4 border-accent pl-6 py-4 my-6 italic text-editorial-light bg-editorial-charcoal rounded-r-lg"
          >
            <p className="text-xl mb-2">"{block.content}"</p>
            {block.author && (
              <cite className="text-sm text-editorial-gray">— {block.author}</cite>
            )}
          </blockquote>
        );
      
      case 'image':
        return (
          <figure key={index} className="my-8">
            <img
              src={block.src}
              alt={block.alt}
              className="w-full rounded-lg"
            />
            {block.caption && (
              <figcaption className="text-sm text-editorial-gray mt-2 text-center">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      
      case 'list':
        const ListTag = block.ordered ? 'ol' : 'ul';
        return (
          <ListTag
            key={index}
            className={`my-6 space-y-2 ${
              block.ordered ? 'list-decimal' : 'list-disc'
            } list-inside text-editorial-light editorial-body`}
          >
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ListTag>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="prose prose-invert max-w-none">
      {article.content.map((block, index) => renderContentBlock(block, index))}
    </div>
  );
};

