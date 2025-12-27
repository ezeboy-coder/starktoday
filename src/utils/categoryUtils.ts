import type { Category } from '../types';

export const categoryLabels: Record<Category, string> = {
  'ai': 'AI & Machine Learning',
  'startups': 'Startups & VC',
  'software': 'Software & Programming',
  'gadgets': 'Gadgets & Consumer Tech',
  'security': 'Cybersecurity',
  'web3': 'Web3 & Blockchain',
  'future-tech': 'Space & Future Tech',
  'all': 'All News',
};

export const categoryColors: Record<Category, string> = {
  'ai': 'bg-purple-500/20 text-purple-300',
  'startups': 'bg-green-500/20 text-green-300',
  'software': 'bg-blue-500/20 text-blue-300',
  'gadgets': 'bg-pink-500/20 text-pink-300',
  'security': 'bg-red-500/20 text-red-300',
  'web3': 'bg-yellow-500/20 text-yellow-300',
  'future-tech': 'bg-cyan-500/20 text-cyan-300',
  'all': 'bg-gray-500/20 text-gray-300',
};

