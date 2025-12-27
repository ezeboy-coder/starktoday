import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from '../pages/Home';
import { NewsFeed } from '../pages/NewsFeed';
import { ArticlePage } from '../pages/ArticlePage';
import { Categories } from '../pages/Categories';
import { CategoryPage } from '../pages/CategoryPage';
import { Trending } from '../pages/Trending';
import { About } from '../pages/About';
import { Contact } from '../pages/Contact';
import { Newsletter } from '../pages/Newsletter';
import { Search } from '../pages/Search';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'news',
        element: <NewsFeed />,
      },
      {
        path: 'article/:slug',
        element: <ArticlePage />,
      },
      {
        path: 'categories',
        element: <Categories />,
      },
      {
        path: 'categories/:category',
        element: <CategoryPage />,
      },
      {
        path: 'trending',
        element: <Trending />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'newsletter',
        element: <Newsletter />,
      },
      {
        path: 'search',
        element: <Search />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);


