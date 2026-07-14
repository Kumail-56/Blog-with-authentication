import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import type { Category, BlogPost } from '@/types';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogListSkeleton } from '@/components/ui/Skeleton';
import * as store from '@/lib/store';

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    store.initializeStore();
    const cats = store.getAllCategories();
    const allPosts = store.getPublishedPosts();
    const catsWithCounts = cats.map((c) => ({
      ...c,
      postsCount: allPosts.filter((p) => p.category === c.name).length,
    }));
    setCategories(catsWithCounts);
    setPosts(allPosts);
    setLoading(false);
  }, []);

  return (
    <div className="container-content py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-ink-900 dark:text-white mb-2">Categories</h1>
        <p className="text-ink-500 dark:text-ink-400">Browse articles by topic and find exactly what interests you.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-32 skeleton rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/categories/${cat.slug}`}
                className="group block card-surface p-6 hover:border-ink-300 dark:hover:border-ink-700 hover:shadow-lg hover:shadow-ink-900/5 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="h-12 w-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className="text-sm text-ink-400">{cat.postsCount} articles</span>
                </div>
                <h3 className="text-lg font-bold text-ink-900 dark:text-white mb-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-ink-500 dark:text-ink-400">{cat.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* Latest in all categories */}
      <h2 className="text-2xl font-bold text-ink-900 dark:text-white mb-6">Latest Across All Categories</h2>
      {loading ? (
        <BlogListSkeleton count={6} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 6).map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
