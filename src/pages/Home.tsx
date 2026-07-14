import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Sparkles, PenSquare, Users, BookOpen } from 'lucide-react';
import type { BlogPost, Category, UserProfile } from '@/types';
import { BlogCard } from '@/components/blog/BlogCard';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { BlogListSkeleton } from '@/components/ui/Skeleton';
import { formatNumber } from '@/lib/utils';
import * as store from '@/lib/store';

export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    store.initializeStore();
    setPosts(store.getPublishedPosts());
    setCategories(store.getAllCategories());
    setAuthors(store.getAllUsers());
    setLoading(false);
  }, []);

  const featured = posts.filter((p) => p.featured).slice(0, 1);
  const trending = posts.filter((p) => p.trending).slice(0, 4);
  const latest = posts.slice(0, 6);
  const recommended = posts.filter((p) => !p.featured).sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 3);
  const topAuthors = authors.sort((a, b) => b.followersCount - a.followersCount).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="brand" className="mb-6">
              <Sparkles className="h-3 w-3" /> Welcome to Inkwell
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 dark:text-white mb-6 text-balance leading-[1.1]">
              Where ideas <span className="gradient-text">find their voice</span>
            </h1>
            <p className="text-lg text-ink-500 dark:text-ink-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              A modern platform for writers and readers. Discover stories, share your knowledge, and connect with a community of curious minds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 bg-brand-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/25"
              >
                Explore Articles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/create"
                className="inline-flex items-center gap-2 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 text-ink-800 dark:text-ink-100 px-6 py-3 rounded-xl font-medium hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors"
              >
                <PenSquare className="h-4 w-4" /> Start Writing
              </Link>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12 max-w-lg mx-auto">
              {[
                { Icon: BookOpen, label: 'Articles', value: '12K+' },
                { Icon: Users, label: 'Writers', value: '50K+' },
                { Icon: TrendingUp, label: 'Reads', value: '2M+' },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="text-center">
                  <Icon className="h-5 w-5 text-brand-500 mx-auto mb-1" />
                  <div className="text-2xl font-bold text-ink-900 dark:text-white">{value}</div>
                  <div className="text-xs text-ink-400">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      {featured.length > 0 && (
        <section className="container-content py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-ink-900 dark:text-white">Featured Article</h2>
          </div>
          {loading ? (
            <div className="h-80 skeleton rounded-2xl" />
          ) : (
            <BlogCard post={featured[0]} variant="featured" />
          )}
        </section>
      )}

      {/* Trending */}
      <section className="container-content py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-ink-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-brand-500" />
            Trending Now
          </h2>
          <Link to="/explore?sort=trending" className="text-sm text-brand-600 dark:text-brand-400 font-medium hover:underline">
            View all
          </Link>
        </div>
        {loading ? (
          <BlogListSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Popular Categories */}
      <section className="container-content py-8">
        <h2 className="text-2xl font-bold text-ink-900 dark:text-white mb-6">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.slice(0, 8).map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/categories/${cat.slug}`}
                className="group block card-surface p-5 hover:border-ink-300 dark:hover:border-ink-700 hover:shadow-lg hover:shadow-ink-900/5 transition-all"
              >
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                >
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-ink-900 dark:text-white mb-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-ink-400">{cat.description.slice(0, 60)}...</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="container-content py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-ink-900 dark:text-white">Latest Articles</h2>
          <Link to="/explore" className="text-sm text-brand-600 dark:text-brand-400 font-medium hover:underline">
            View all
          </Link>
        </div>
        {loading ? (
          <BlogListSkeleton count={6} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Top Authors */}
      <section className="container-content py-8">
        <h2 className="text-2xl font-bold text-ink-900 dark:text-white mb-6">Top Authors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topAuthors.map((author, i) => (
            <motion.div
              key={author.uid}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/profile/${author.uid}`}
                className="group card-surface p-5 flex flex-col items-center text-center hover:border-ink-300 dark:hover:border-ink-700 hover:shadow-lg hover:shadow-ink-900/5 transition-all"
              >
                <Avatar src={author.photoURL} alt={author.displayName} size="xl" />
                <h3 className="font-bold text-ink-900 dark:text-white mt-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {author.displayName}
                </h3>
                <p className="text-xs text-ink-500 dark:text-ink-400 mt-1 line-clamp-2">{author.bio}</p>
                <div className="flex items-center gap-1 mt-3 text-sm text-ink-400">
                  <Users className="h-4 w-4" />
                  {formatNumber(author.followersCount)} followers
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommended Reading */}
      <section className="container-content py-8">
        <h2 className="text-2xl font-bold text-ink-900 dark:text-white mb-6">Recommended Reading</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommended.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="container-content py-12">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 dark:bg-ink-900 p-8 sm:p-12">
          <div className="absolute inset-0 gradient-brand opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/30 to-ink-950/40" />
          <div className="relative z-10 max-w-2xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-3">Never miss a story</h2>
            <p className="text-white/80 mb-6">
              Subscribe to our newsletter and get the best articles delivered to your inbox every week.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:border-white/60"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-white text-brand-700 font-medium hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-white/60 text-xs mt-4">No spam. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
