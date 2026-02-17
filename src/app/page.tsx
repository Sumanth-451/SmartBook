'use client';

import { AddBookmarkForm } from '@/components/AddBookmarkForm';
import { AuthButton } from '@/components/AuthButton';
import { BookmarkList } from '@/components/BookmarkList';
import { useAuth } from '@/hooks/useAuth';

// Make this page dynamic as it requires authentication
export const dynamic = 'force-dynamic';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Smart Bookmarks</h1>
          <AuthButton />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {user ? (
          <>
            <div className="mb-8">
              <p className="text-gray-600">
                Welcome, <span className="font-semibold">{user.email}</span>
              </p>
            </div>
            <AddBookmarkForm />
            <div>
              <h2 className="text-2xl font-bold mb-4">Your Bookmarks</h2>
              <BookmarkList />
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Welcome to Smart Bookmarks
            </h2>
            <p className="text-gray-600 mb-8">
              A simple, elegant bookmark manager with real-time sync.
            </p>
            <p className="text-gray-500">
              Sign in with Google to get started.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
