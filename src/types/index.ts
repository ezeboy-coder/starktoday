export type Category = 
  | 'ai'
  | 'startups'
  | 'software'
  | 'gadgets'
  | 'security'
  | 'web3'
  | 'future-tech'
  | 'all';

export interface Author {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: ContentBlock[];
  category: Category;
  author: Author;
  publishedAt: string;
  readTime: number;
  image: string;
  tags: string[];
  views?: number;
  featured?: boolean;
  trending?: boolean;
}

export type ContentBlock = 
  | { type: 'paragraph'; content: string }
  | { type: 'heading'; level: 1 | 2 | 3; content: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'quote'; content: string; author?: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'list'; items: string[]; ordered?: boolean };

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}


