# Inkwell — Modern Blogging Platform

A premium, production-ready blogging platform built with React, TypeScript, Vite, Tailwind CSS, and Firebase. Inspired by Medium, Dev.to, Hashnode, and Substack.

## Features

- **Authentication**: Email/password sign up & login, Google sign-in, password reset, protected routes, session persistence
- **Blog Management**: Create, edit, delete, publish, and save drafts. Rich markdown editor with live preview, cover image selection, tags, categories, and auto-calculated reading time
- **Social Features**: Likes, bookmarks, comments with replies, reading history, notifications
- **Discovery**: Global search (by title, author, category, tags), category filtering, sorting (latest, trending, most-liked, most-viewed), load-more pagination
- **User Profiles**: Bio, social links, published/draft articles, reading history, bookmarks, stats (total likes, views, followers)
- **Settings**: Theme toggle (dark/light), language selector, notification preferences, password change, profile editing
- **Design**: Dark mode default with full light mode support, responsive across all viewport sizes, skeleton loading, toast notifications, error boundaries, empty states, smooth Framer Motion animations
- **Performance**: Route-level code splitting with React.lazy, lazy-loaded images, optimized bundle sizes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Auth & Database | Firebase (Auth, Firestore, Storage) |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
npm run dev
```

The app runs in **demo mode** out of the box — it uses localStorage as a mock database with pre-seeded content, so you can explore all features without configuring Firebase.

### Connecting Firebase (Optional)

To use real Firebase Authentication and Firestore instead of the localStorage demo:

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable **Authentication** (Email/Password and Google providers)
3. Create a **Firestore Database**
4. Enable **Storage** for image uploads
5. Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
cp .env.example .env
```

6. Add your values:
```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

When Firebase credentials are detected, the app automatically uses Firebase. Otherwise, it falls back to the localStorage demo mode.

### Firebase Security Rules

Add these Firestore rules to enforce that users can only manage their own data:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{postId} {
      allow read: if resource.data.status == 'published' || request.auth.uid == resource.data.authorId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.authorId;
      allow update, delete: if request.auth.uid == resource.data.authorId;
    }
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth.uid == userId;
    }
    match /comments/{commentId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.authorId;
    }
    match /notifications/{notifId} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
  }
}
```

## Available Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview production build
npm run typecheck  # TypeScript type checking
npm run lint       # ESLint
```

## Project Structure

```
src/
├── components/
│   ├── auth/          # Auth layout
│   ├── blog/          # Blog-specific components (BlogCard, Editor, Comments, etc.)
│   ├── common/        # Shared utilities (ScrollToTop)
│   ├── layout/        # Navbar, Footer, Layout, ProtectedRoute
│   └── ui/            # Reusable UI primitives (Button, Input, Card, Modal, etc.)
├── contexts/          # React contexts (Auth, Theme, Toast)
├── lib/               # Firebase config, data store, utilities, seed data
├── pages/             # Route-level page components
├── types/             # TypeScript type definitions
├── App.tsx            # Root component with routing
├── main.tsx           # Entry point
└── index.css          # Global styles + Tailwind
```

## Deployment (Vercel)

1. Push your repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add your environment variables in the Vercel project settings:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
4. Deploy — Vercel will automatically run `npm run build` and serve the `dist/` folder

## Demo Account

The app comes with pre-seeded demo authors. You can sign in with:
- Email: `sarah.chen@example.com`
- Password: any value

Or create a new account — it will be stored in localStorage.

## License

MIT
