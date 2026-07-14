import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Heart, FileText, Edit, Users, Bookmark, Clock, Eye } from 'lucide-react';
import type { BlogPost, UserProfile, ReadingHistoryItem } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { BlogCard } from '@/components/blog/BlogCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/contexts/AuthContext';
import { formatDate, formatNumber } from '@/lib/utils';
import * as store from '@/lib/store';
import { cn } from '@/lib/utils';

type Tab = 'published' | 'drafts' | 'history' | 'bookmarks';

export default function Profile() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [userPosts, setUserPosts] = useState<BlogPost[]>([]);
  const [history, setHistory] = useState<ReadingHistoryItem[]>([]);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<BlogPost[]>([]);
  const [tab, setTab] = useState<Tab>('published');
  const [loading, setLoading] = useState(true);

  const targetUid = id || user?.uid;

  useEffect(() => {
    store.initializeStore();
    if (targetUid) {
      const p = store.getUserById(targetUid);
      setProfile(p);
      const posts = store.getPostsByAuthor(targetUid);
      setUserPosts(posts);
      if (user && targetUid === user.uid) {
        setHistory(store.getReadingHistory(targetUid));
        const bmIds = store.getBookmarks(targetUid);
        setBookmarkedPosts(store.getPublishedPosts().filter((p) => bmIds.includes(p.id)));
      }
    }
    setLoading(false);
  }, [targetUid, user]);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center">
      <div className="animate-spin h-8 w-8 border-2 border-brand-500 border-t-transparent rounded-full" />
    </div>;
  }

  if (!profile) {
    return (
      <div className="container-content py-20">
        <EmptyState
          icon={<Users className="h-8 w-8" />}
          title="User not found"
          description="This profile doesn't exist."
          actionLabel="Go home"
          actionLink="/"
        />
      </div>
    );
  }

  const isOwnProfile = user?.uid === targetUid;
  const publishedPosts = userPosts.filter((p) => p.status === 'published');
  const draftPosts = userPosts.filter((p) => p.status === 'draft');
  const totalLikes = publishedPosts.reduce((sum, p) => sum + p.likesCount, 0);
  const totalViews = publishedPosts.reduce((sum, p) => sum + p.viewsCount, 0);

  const tabs: { value: Tab; label: string; count: number; show: boolean }[] = [
    { value: 'published', label: 'Published', count: publishedPosts.length, show: true },
    { value: 'drafts', label: 'Drafts', count: draftPosts.length, show: isOwnProfile },
    { value: 'history', label: 'Reading History', count: history.length, show: isOwnProfile },
    { value: 'bookmarks', label: 'Bookmarks', count: bookmarkedPosts.length, show: isOwnProfile },
  ];

  const visibleTabs = tabs.filter((t) => t.show);

  return (
    <div>
      {/* Profile header */}
      <div className="relative">
        <div className="h-48 sm:h-64 gradient-brand" />
        <div className="container-content">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 sm:-mt-20 pb-6">
            <Avatar
              src={profile.photoURL}
              alt={profile.displayName}
              size="xl"
              className="ring-4 ring-white dark:ring-ink-950 h-24 w-24 sm:h-32 sm:w-32 !ring-4"
            />
            <div className="flex-1 pb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 dark:text-white">{profile.displayName}</h1>
              <p className="text-sm text-ink-500 dark:text-ink-400">{profile.email}</p>
              {profile.bio && <p className="text-sm text-ink-600 dark:text-ink-300 mt-2 max-w-2xl">{profile.bio}</p>}
              <div className="flex items-center gap-4 mt-3 text-sm text-ink-400">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" /> Joined {formatDate(profile.joinedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" /> {formatNumber(profile.followersCount)} followers
                </span>
              </div>
              {/* Social links */}
              {Object.values(profile.socialLinks).some((v) => v) && (
                <div className="flex items-center gap-3 mt-3">
                  {profile.socialLinks.twitter && (
                    <a href={`https://twitter.com/${profile.socialLinks.twitter}`} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-brand-500 transition-colors">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </a>
                  )}
                  {profile.socialLinks.github && (
                    <a href={`https://github.com/${profile.socialLinks.github}`} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-brand-500 transition-colors">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                    </a>
                  )}
                  {profile.socialLinks.linkedin && (
                    <a href={`https://linkedin.com/in/${profile.socialLinks.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-brand-500 transition-colors">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                  )}
                  {profile.socialLinks.website && (
                    <a href={`https://${profile.socialLinks.website}`} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-brand-500 transition-colors text-sm">
                      {profile.socialLinks.website}
                    </a>
                  )}
                </div>
              )}
            </div>
            {isOwnProfile && (
              <Link to="/settings" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-200 text-sm font-medium hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors">
                <Edit className="h-4 w-4" /> Edit Profile
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container-content">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { Icon: FileText, label: 'Published', value: publishedPosts.length },
            { Icon: Heart, label: 'Total Likes', value: formatNumber(totalLikes) },
            { Icon: Eye, label: 'Total Views', value: formatNumber(totalViews) },
            { Icon: Users, label: 'Followers', value: formatNumber(profile.followersCount) },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="card-surface p-4 text-center">
              <Icon className="h-5 w-5 text-brand-500 mx-auto mb-2" />
              <div className="text-xl font-bold text-ink-900 dark:text-white">{value}</div>
              <div className="text-xs text-ink-400">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="container-content">
        <div className="flex items-center gap-1 border-b border-ink-200 dark:border-ink-800 mb-6 overflow-x-auto no-scrollbar">
          {visibleTabs.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={cn(
                'px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                tab === t.value
                  ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-white',
              )}
            >
              {t.label} <span className="text-ink-400">({t.count})</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'published' && (
          publishedPosts.length === 0 ? (
            <EmptyState icon={<FileText className="h-8 w-8" />} title="No published articles" description={isOwnProfile ? "You haven't published any articles yet." : `${profile.displayName} hasn't published any articles yet.`} actionLabel={isOwnProfile ? "Write an article" : undefined} actionLink={isOwnProfile ? "/create" : undefined} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedPosts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
          )
        )}

        {tab === 'drafts' && isOwnProfile && (
          draftPosts.length === 0 ? (
            <EmptyState icon={<FileText className="h-8 w-8" />} title="No drafts" description="Your saved drafts will appear here." actionLabel="Write an article" actionLink="/create" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {draftPosts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
          )
        )}

        {tab === 'history' && isOwnProfile && (
          history.length === 0 ? (
            <EmptyState icon={<Clock className="h-8 w-8" />} title="No reading history" description="Articles you read will appear here." actionLabel="Explore articles" actionLink="/explore" />
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <Link key={item.id} to={`/blog/${item.postId}`} className="flex items-center gap-4 card-surface p-4 hover:border-ink-300 dark:hover:border-ink-700 transition-colors group">
                  <img src={item.postCover} alt="" className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-ink-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">{item.postTitle}</h3>
                    <p className="text-sm text-ink-400">Read {formatDate(item.readAt)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )
        )}

        {tab === 'bookmarks' && isOwnProfile && (
          bookmarkedPosts.length === 0 ? (
            <EmptyState icon={<Bookmark className="h-8 w-8" />} title="No bookmarks" description="Save articles to read them later." actionLabel="Explore articles" actionLink="/explore" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedPosts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
