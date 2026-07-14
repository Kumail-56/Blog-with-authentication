export type UserRole = 'author' | 'reader';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  bio: string;
  photoURL: string;
  role: UserRole;
  socialLinks: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    website?: string;
  };
  followersCount: number;
  joinedAt: number;
  preferences: {
    emailNotifications: boolean;
    pushNotifications: boolean;
    newsletter: boolean;
  };
}

export type PostStatus = 'published' | 'draft';

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  coverImage: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  category: string;
  tags: string[];
  status: PostStatus;
  likesCount: number;
  commentsCount: number;
  viewsCount: number;
  readTime: number;
  featured: boolean;
  trending: boolean;
  createdAt: number;
  updatedAt: number;
  publishedAt: number | null;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  likes: string[];
  parentId: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  icon: string;
  postsCount: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'reply' | 'follow' | 'system';
  title: string;
  message: string;
  read: boolean;
  link: string;
  createdAt: number;
}

export interface ReadingHistoryItem {
  id: string;
  userId: string;
  postId: string;
  postTitle: string;
  postCover: string;
  readAt: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}
