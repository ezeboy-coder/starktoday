import { Twitter, Facebook, Linkedin, Link2, Copy } from 'lucide-react';
import { useState } from 'react';
import type { Article } from '../../types';

interface ShareButtonsProps {
  article: Article;
}

export const ShareButtons = ({ article }: ShareButtonsProps) => {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/article/${article.slug}`;

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-4 pt-8 border-t border-editorial-gray">
      <span className="text-sm font-medium text-editorial-light">Share:</span>
      <div className="flex items-center gap-3">
        <a
          href={shareLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg hover:bg-editorial-charcoal transition-colors"
          aria-label="Share on Twitter"
        >
          <Twitter className="w-5 h-5 text-editorial-light" />
        </a>
        <a
          href={shareLinks.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg hover:bg-editorial-charcoal transition-colors"
          aria-label="Share on Facebook"
        >
          <Facebook className="w-5 h-5 text-editorial-light" />
        </a>
        <a
          href={shareLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg hover:bg-editorial-charcoal transition-colors"
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="w-5 h-5 text-editorial-light" />
        </a>
        <button
          onClick={copyToClipboard}
          className="p-2 rounded-lg hover:bg-editorial-charcoal transition-colors"
          aria-label="Copy link"
        >
          {copied ? (
            <Copy className="w-5 h-5 text-accent" />
          ) : (
            <Link2 className="w-5 h-5 text-editorial-light" />
          )}
        </button>
      </div>
    </div>
  );
};

