# StackToday.net

A modern, editorial-grade React news platform for technology journalism. Built with React 18, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **Editorial Design**: Magazine-style layout with bold typography and asymmetric grids
- **Dark/Light Mode**: Seamless theme switching with persistent preferences
- **Responsive**: Fully responsive design optimized for all devices
- **Fast Navigation**: Smooth page transitions powered by Framer Motion
- **Search**: Real-time article search functionality
- **Categories**: Organized content by technology topics
- **Trending**: Discover the most popular stories
- **Newsletter**: Email subscription interface
- **Article Pages**: Rich content rendering with code blocks, quotes, and images

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Framer Motion** - Animation library
- **Zustand** - State management
- **Lucide React** - Icon library
- **React Syntax Highlighter** - Code block rendering

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layouts/        # Layout components
│   └── routes.tsx      # Route configuration
├── components/
│   ├── ui/             # Reusable UI components
│   ├── cards/          # Article card components
│   ├── navigation/     # Header, Footer, Search
│   └── article/        # Article-specific components
├── pages/              # Page components
├── data/               # Mock data
├── services/           # Business logic
├── store/              # Zustand stores
├── types/              # TypeScript types
└── utils/              # Utility functions
```

## 🎨 Design System

### Colors
- **Primary**: Electric blue accent (`#00d9ff`)
- **Background**: Near-black charcoal (`#0a0a0a`)
- **Text**: Soft grays and whites for contrast

### Typography
- **Headlines**: Large, bold, editorial-style
- **Body**: Readable, relaxed line-height
- **Font**: Inter (Google Fonts)

## 📄 Pages

- `/` - Home page with featured articles
- `/news` - All news feed with filters
- `/article/:slug` - Individual article pages
- `/categories` - Browse by category
- `/categories/:category` - Category-specific articles
- `/trending` - Trending articles
- `/about` - About page
- `/contact` - Contact form
- `/newsletter` - Newsletter subscription
- `/search` - Search page

## 🔧 Configuration

### Tailwind CSS
Custom theme configuration in `tailwind.config.js` with editorial color palette and typography settings.

### Routing
All routes defined in `src/app/routes.tsx` using React Router v6.

### State Management
Theme preferences stored in Zustand with localStorage persistence.

## 🚀 Deployment

The project is ready to deploy to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **GitHub Pages**: Configure in `vite.config.ts`

## 📝 Content Management

Currently uses mock data in `src/data/mockArticles.ts`. To integrate with a CMS:

1. Replace `articleService` in `src/services/articleService.ts`
2. Update API calls to fetch from your CMS
3. Maintain the same TypeScript interfaces

## 🎯 Future Enhancements

- [ ] Admin panel for content management
- [ ] User authentication and comments
- [ ] RSS feed support
- [ ] SEO optimization with meta tags
- [ ] Progressive Web App (PWA) support
- [ ] Analytics integration
- [ ] Newsletter backend integration

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👨‍💻 Development

Built with ❤️ using modern React best practices and editorial design principles.
