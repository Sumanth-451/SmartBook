'use client';

import { useBookmarks } from '@/hooks/useBookmarks';
import { BookmarkItem } from './BookmarkItem';

export function BookmarkList() {
  const { bookmarks, loading } = useBookmarks();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-gray-500">Loading bookmarks...</div>
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-gray-500">No bookmarks yet. Add one to get started!</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {bookmarks.map((bookmark) => (
        <BookmarkItem key={bookmark.id} bookmark={bookmark} />
      ))}
    </div>
  );
}
