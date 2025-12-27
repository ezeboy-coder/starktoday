import { Link } from 'react-router-dom';
import { Github, Twitter, Mail } from 'lucide-react';
import { Logo } from '../ui/Logo';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    'News': [
      { path: '/news', label: 'Latest News' },
      { path: '/trending', label: 'Trending' },
      { path: '/categories', label: 'Categories' },
    ],
    'About': [
      { path: '/about', label: 'About Us' },
      { path: '/contact', label: 'Contact' },
      { path: '/newsletter', label: 'Newsletter' },
    ],
    'Legal': [
      { path: '#', label: 'Privacy Policy' },
      { path: '#', label: 'Terms of Service' },
      { path: '#', label: 'Cookie Policy' },
    ],
  };

  return (
    <footer className="bg-editorial-charcoal border-t border-editorial-gray mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Logo />
            <p className="text-editorial-gray text-sm mb-4">
              Your source for the latest in technology, innovation, and the future of digital.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-editorial-gray hover:text-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-editorial-gray hover:text-accent transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-editorial-gray hover:text-accent transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-editorial-light mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-editorial-gray hover:text-accent transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-editorial-gray text-center text-sm text-editorial-gray">
          <p>&copy; {currentYear} StackToday.net. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};


