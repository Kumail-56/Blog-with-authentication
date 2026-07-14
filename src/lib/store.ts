import type { BlogPost, Category, Comment, Notification, ReadingHistoryItem, UserProfile } from '@/types';
import { seedCategories, seedPosts, seedAuthors } from './seedData';
import { generateId } from './utils';

const STORAGE_KEYS = {
  posts: 'inkwell_posts',
  users: 'inkwell_users',
  categories: 'inkwell_categories',
  comments: 'inkwell_comments',
  likes: 'inkwell_likes',
  bookmarks: 'inkwell_bookmarks',
  history: 'inkwell_history',
  notifications: 'inkwell_notifications',
  session: 'inkwell_session',
  initialized: 'inkwell_initialized',
};

function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
}

export function initializeStore(): void {
  if (localStorage.getItem(STORAGE_KEYS.initialized)) return;
  setItem(STORAGE_KEYS.posts, seedPosts);
  setItem(STORAGE_KEYS.users, seedAuthors);
  setItem(STORAGE_KEYS.categories, seedCategories);
  setItem(STORAGE_KEYS.comments, []);
  setItem(STORAGE_KEYS.likes, {});
  setItem(STORAGE_KEYS.bookmarks, {});
  setItem(STORAGE_KEYS.history, {});
  setItem(STORAGE_KEYS.notifications, []);
  localStorage.setItem(STORAGE_KEYS.initialized, '1');
}

// ===== Posts =====

export function getAllPosts(): BlogPost[] {
  return getItem<BlogPost[]>(STORAGE_KEYS.posts, []);
}

export function getPublishedPosts(): BlogPost[] {
  return getAllPosts().filter((p) => p.status === 'published');
}

export function getPostById(id: string): BlogPost | null {
  return getAllPosts().find((p) => p.id === id) || null;
}

export function getPostsByAuthor(authorId: string): BlogPost[] {
  return getAllPosts().filter((p) => p.authorId === authorId);
}

export function savePost(post: BlogPost): void {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.id === post.id);
  if (idx >= 0) {
    posts[idx] = post;
  } else {
    posts.unshift(post);
  }
  setItem(STORAGE_KEYS.posts, posts);
}

export function deletePost(id: string): void {
  const posts = getAllPosts().filter((p) => p.id !== id);
  setItem(STORAGE_KEYS.posts, posts);
  const comments = getAllComments().filter((c) => c.postId !== id);
  setItem(STORAGE_KEYS.comments, comments);
}

export function incrementViews(postId: string): void {
  const posts = getAllPosts();
  const post = posts.find((p) => p.id === postId);
  if (post) {
    post.viewsCount += 1;
    setItem(STORAGE_KEYS.posts, posts);
  }
}

// ===== Users =====

export function getAllUsers(): UserProfile[] {
  return getItem<UserProfile[]>(STORAGE_KEYS.users, []);
}

export function getUserById(uid: string): UserProfile | null {
  return getAllUsers().find((u) => u.uid === uid) || null;
}

export function saveUser(user: UserProfile): void {
  const users = getAllUsers();
  const idx = users.findIndex((u) => u.uid === user.uid);
  if (idx >= 0) {
    users[idx] = user;
  } else {
    users.push(user);
  }
  setItem(STORAGE_KEYS.users, users);
}

// ===== Categories =====

export function getAllCategories(): Category[] {
  return getItem<Category[]>(STORAGE_KEYS.categories, seedCategories);
}

export function getCategoryBySlug(slug: string): Category | null {
  return getAllCategories().find((c) => c.slug === slug) || null;
}

// ===== Comments =====

export function getAllComments(): Comment[] {
  return getItem<Comment[]>(STORAGE_KEYS.comments, []);
}

export function getCommentsByPost(postId: string): Comment[] {
  return getAllComments().filter((c) => c.postId === postId);
}

export function saveComment(comment: Comment): void {
  const comments = getAllComments();
  comments.push(comment);
  setItem(STORAGE_KEYS.comments, comments);
  const posts = getAllPosts();
  const post = posts.find((p) => p.id === comment.postId);
  if (post) {
    post.commentsCount += 1;
    setItem(STORAGE_KEYS.posts, posts);
  }
}

export function updateComment(id: string, content: string): void {
  const comments = getAllComments();
  const idx = comments.findIndex((c) => c.id === id);
  if (idx >= 0) {
    comments[idx].content = content;
    comments[idx].updatedAt = Date.now();
    setItem(STORAGE_KEYS.comments, comments);
  }
}

export function deleteComment(id: string): void {
  const comments = getAllComments();
  const target = comments.find((c) => c.id === id);
  const toDelete = new Set<string>([id]);
  if (target) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const c of comments) {
        if (c.parentId && toDelete.has(c.parentId) && !toDelete.has(c.id)) {
          toDelete.add(c.id);
          changed = true;
        }
      }
    }
  }
  const filtered = comments.filter((c) => !toDelete.has(c.id));
  setItem(STORAGE_KEYS.comments, filtered);
  if (target) {
    const posts = getAllPosts();
    const post = posts.find((p) => p.id === target.postId);
    if (post) {
      post.commentsCount = Math.max(0, post.commentsCount - toDelete.size);
      setItem(STORAGE_KEYS.posts, posts);
    }
  }
}

export function toggleCommentLike(commentId: string, userId: string): void {
  const comments = getAllComments();
  const comment = comments.find((c) => c.id === commentId);
  if (!comment) return;
  const idx = comment.likes.indexOf(userId);
  if (idx >= 0) {
    comment.likes.splice(idx, 1);
  } else {
    comment.likes.push(userId);
  }
  setItem(STORAGE_KEYS.comments, comments);
}

// ===== Likes =====

type LikesMap = Record<string, string[]>;

function getLikesMap(): LikesMap {
  return getItem<LikesMap>(STORAGE_KEYS.likes, {});
}

export function hasLiked(postId: string, userId: string): boolean {
  const map = getLikesMap();
  return (map[postId] || []).includes(userId);
}

export function toggleLike(postId: string, userId: string): boolean {
  const map = getLikesMap();
  const likes = map[postId] || [];
  const idx = likes.indexOf(userId);
  let liked: boolean;
  if (idx >= 0) {
    likes.splice(idx, 1);
    liked = false;
  } else {
    likes.push(userId);
    liked = true;
  }
  map[postId] = likes;
  setItem(STORAGE_KEYS.likes, map);
  const posts = getAllPosts();
  const post = posts.find((p) => p.id === postId);
  if (post) {
    post.likesCount = likes.length;
    setItem(STORAGE_KEYS.posts, posts);
  }
  return liked;
}

// ===== Bookmarks =====

type BookmarksMap = Record<string, string[]>;

function getBookmarksMap(): BookmarksMap {
  return getItem<BookmarksMap>(STORAGE_KEYS.bookmarks, {});
}

export function getBookmarks(userId: string): string[] {
  const map = getBookmarksMap();
  return map[userId] || [];
}

export function isBookmarked(postId: string, userId: string): boolean {
  return getBookmarks(userId).includes(postId);
}

export function toggleBookmark(postId: string, userId: string): boolean {
  const map = getBookmarksMap();
  const bookmarks = map[userId] || [];
  const idx = bookmarks.indexOf(postId);
  let bookmarked: boolean;
  if (idx >= 0) {
    bookmarks.splice(idx, 1);
    bookmarked = false;
  } else {
    bookmarks.unshift(postId);
    bookmarked = true;
  }
  map[userId] = bookmarks;
  setItem(STORAGE_KEYS.bookmarks, map);
  return bookmarked;
}

// ===== Reading History =====

type HistoryMap = Record<string, ReadingHistoryItem[]>;

function getHistoryMap(): HistoryMap {
  return getItem<HistoryMap>(STORAGE_KEYS.history, {});
}

export function getReadingHistory(userId: string): ReadingHistoryItem[] {
  const map = getHistoryMap();
  return (map[userId] || []).slice(0, 20);
}

export function addToReadingHistory(userId: string, post: BlogPost): void {
  const map = getHistoryMap();
  const history = map[userId] || [];
  const filtered = history.filter((h) => h.postId !== post.id);
  filtered.unshift({
    id: generateId(),
    userId,
    postId: post.id,
    postTitle: post.title,
    postCover: post.coverImage,
    readAt: Date.now(),
  });
  map[userId] = filtered.slice(0, 20);
  setItem(STORAGE_KEYS.history, map);
}

export function clearReadingHistory(userId: string): void {
  const map = getHistoryMap();
  delete map[userId];
  setItem(STORAGE_KEYS.history, map);
}

// ===== Notifications =====

export function getNotifications(userId: string): Notification[] {
  return getItem<Notification[]>(STORAGE_KEYS.notifications, [])
    .filter((n) => n.userId === userId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function addNotification(notification: Omit<Notification, 'id' | 'createdAt' | 'read'>): void {
  const notifications = getItem<Notification[]>(STORAGE_KEYS.notifications, []);
  notifications.push({
    ...notification,
    id: generateId(),
    createdAt: Date.now(),
    read: false,
  });
  setItem(STORAGE_KEYS.notifications, notifications);
}

export function markNotificationRead(id: string): void {
  const notifications = getItem<Notification[]>(STORAGE_KEYS.notifications, []);
  const n = notifications.find((x) => x.id === id);
  if (n) {
    n.read = true;
    setItem(STORAGE_KEYS.notifications, notifications);
  }
}

export function markAllNotificationsRead(userId: string): void {
  const notifications = getItem<Notification[]>(STORAGE_KEYS.notifications, []);
  notifications.forEach((n) => {
    if (n.userId === userId) n.read = true;
  });
  setItem(STORAGE_KEYS.notifications, notifications);
}

// ===== Session =====

export function getSession(): string | null {
  return localStorage.getItem(STORAGE_KEYS.session);
}

export function setSession(uid: string): void {
  localStorage.setItem(STORAGE_KEYS.session, uid);
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEYS.session);
}
