import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { Layout } from '@/components/layout/Layout';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';

const Home = lazy(() => import('@/pages/Home'));
const Explore = lazy(() => import('@/pages/Explore'));
const Categories = lazy(() => import('@/pages/Categories'));
const CategoryDetail = lazy(() => import('@/pages/CategoryDetail'));
const BlogDetails = lazy(() => import('@/pages/BlogDetails'));
const Login = lazy(() => import('@/pages/Login'));
const Signup = lazy(() => import('@/pages/Signup'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const CreateBlog = lazy(() => import('@/pages/CreateBlog'));
const EditBlog = lazy(() => import('@/pages/EditBlog'));
const Bookmarks = lazy(() => import('@/pages/Bookmarks'));
const Profile = lazy(() => import('@/pages/Profile'));
const Settings = lazy(() => import('@/pages/Settings'));
const Notifications = lazy(() => import('@/pages/Notifications'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="animate-spin h-8 w-8 border-2 border-brand-500 border-t-transparent rounded-full" />
    </div>
  );
}

function withSuspense(Component: React.LazyExoticComponent<React.ComponentType>) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

function withProtectedSuspense(Component: React.LazyExoticComponent<React.ComponentType>) {
  return (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <Component />
      </Suspense>
    </ProtectedRoute>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: withSuspense(Home) },
      { path: '/explore', element: withSuspense(Explore) },
      { path: '/categories', element: withSuspense(Categories) },
      { path: '/categories/:slug', element: withSuspense(CategoryDetail) },
      { path: '/blog/:id', element: withSuspense(BlogDetails) },
      { path: '/about', element: withSuspense(About) },
      { path: '/contact', element: withSuspense(Contact) },
      { path: '/privacy', element: withSuspense(Privacy) },
      { path: '/terms', element: withSuspense(Terms) },
      { path: '/profile', element: withProtectedSuspense(Profile) },
      { path: '/profile/:id', element: withSuspense(Profile) },
      { path: '/create', element: withProtectedSuspense(CreateBlog) },
      { path: '/edit/:id', element: withProtectedSuspense(EditBlog) },
      { path: '/bookmarks', element: withProtectedSuspense(Bookmarks) },
      { path: '/settings', element: withProtectedSuspense(Settings) },
      { path: '/notifications', element: withProtectedSuspense(Notifications) },
      { path: '*', element: withSuspense(NotFound) },
    ],
  },
  {
    path: '/login',
    element: withSuspense(Login),
  },
  {
    path: '/signup',
    element: withSuspense(Signup),
  },
  {
    path: '/forgot-password',
    element: withSuspense(ForgotPassword),
  },
]);

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <ScrollToTop />
            <RouterProvider router={router} />
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
