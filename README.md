# Smart Bookmark App

A modern, real-time bookmark manager built with Next.js, Supabase, and Tailwind CSS. Sign in with Google OAuth and manage your bookmarks with instant synchronization across tabs.

## Features

- 🔐 **Google OAuth Authentication** - Sign in securely with your Google account
- 📌 **Add Bookmarks** - Save URLs with custom titles
- 🔄 **Real-time Sync** - See bookmark updates instantly across all open tabs
- 🗑️ **Delete Bookmarks** - Remove bookmarks you no longer need
- 🔒 **Private Bookmarks** - Your bookmarks are only visible to you
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 15+ (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth (Google OAuth)
- **Database**: Supabase PostgreSQL
- **Real-time Updates**: Supabase Realtime
- **UI Notifications**: React Hot Toast
- **Hosting**: Vercel

## Prerequisites

Before you begin, you'll need:

- Node.js 18+ and npm
- A Supabase account (https://supabase.com)
- A Google OAuth application credentials

## Setup Instructions

### 1. Supabase Setup

1. Create a new project on [Supabase](https://supabase.com)
2. Create a new table called `bookmarks` with the following schema:

```sql
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, url)
);

-- Enable RLS
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own bookmarks"
  ON bookmarks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own bookmarks"
  ON bookmarks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own bookmarks"
  ON bookmarks FOR DELETE
  USING (auth.uid() = user_id);
```

3. Set up Google OAuth:
   - Go to your Supabase project → Authentication → Providers
   - Enable Google provider
   - Add your Google OAuth credentials from Google Cloud Console

### 2. Clone and Setup Project

```bash
# Clone the repository
git clone <repo-url>
cd smartbookmark

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your Supabase credentials
# NEXT_PUBLIC_SUPABASE_URL=your_url
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts and add your environment variables in the Vercel dashboard.

## API Routes

### `GET /api/bookmarks`
Fetch all bookmarks for the authenticated user.

**Response:**
```json
{
  "bookmarks": [
    {
      "id": "uuid",
      "url": "https://example.com",
      "title": "Example Site",
      "user_id": "uuid",
      "created_at": "2024-02-17T10:00:00Z"
    }
  ]
}
```

### `POST /api/bookmarks`
Create a new bookmark.

**Request:**
```json
{
  "url": "https://example.com",
  "title": "Example Site"
}
```

### `DELETE /api/bookmarks?id=<bookmark-id>`
Delete a bookmark by ID.

## Problems & Solutions

### Problem 1: Supabase Auth Helpers Deprecation
**Issue**: Initial attempt used deprecated `@supabase/auth-helpers-nextjs` which is no longer supported.

**Solution**: Migrated to `@supabase/ssr` package with custom server-side and client-side Supabase client creators. This provides better server component support and is the recommended approach for Next.js 13+.

### Problem 2: Project Name Restrictions
**Issue**: npm doesn't allow capital letters in package names, causing the project creation to fail with name "Sbook".

**Solution**: Created the project with the name "smartbookmark" (lowercase) instead.

### Problem 3: Directory Structure Confusion
**Issue**: Created API routes in the root `app/` directory instead of following the created project's structure which uses `src/app/`.

**Solution**: Moved all API routes, components, hooks, and utilities from `app/`, `components/`, `hooks/`, and `lib/` directories into their `src/` equivalents to maintain consistency with the Next.js project structure.

### Problem 4: Real-time Subscriptions
**Issue**: Initial implementation needed user-specific real-time updates to avoid seeing other users' bookmarks or stale data.

**Solution**: Used Supabase Realtime with proper channel subscriptions and Row Level Security (RLS) policies to ensure real-time updates only include the authenticated user's bookmarks.

### Problem 5: Authentication State Management
**Issue**: Need to persist authentication state across page navigation and handle OAuth callback properly.

**Solution**: 
- Created a custom `useAuth` hook that properly handles Supabase auth state changes
- Implemented OAuth callback in `/api/auth/callback/route.ts` to exchange auth code for session
- Used Supabase's built-in session management without NextAuth (simpler approach for this use case)

### Problem 6: CORS and Cookie Handling
**Issue**: Server-side API routes need to properly handle cookies for session management.

**Solution**: Implemented proper cookie handling in the Supabase server client using Next.js cookies API with correct CookieOptions interface.

## Project Structure

```
smartbookmark/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── callback/route.ts
│   │   │   │   └── logout/route.ts
│   │   │   └── bookmarks/route.ts
│   │   ├── auth/
│   │   │   └── error/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AddBookmarkForm.tsx
│   │   ├── AuthButton.tsx
│   │   ├── BookmarkItem.tsx
│   │   └── BookmarkList.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useBookmarks.ts
│   └── lib/
│       ├── supabase-browser.ts
│       └── supabase-server.ts
├── .env.example
├── .env.local (create this with your credentials)
├── package.json
├── next.config.ts
├── tsconfig.json
└── tailwind.config.ts
```

## Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXTAUTH_SECRET=your_secret_key (optional)
NEXTAUTH_URL=http://localhost:3000
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
1. Check the [Supabase documentation](https://supabase.com/docs)
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Open an issue on the GitHub repository

---

**Made with ❤️ using Next.js, Supabase, and Tailwind CSS**
