'use client';

import { Bookmark, useBookmarks } from '@/hooks/useBookmarks';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface BookmarkItemProps {
  bookmark: Bookmark;
}

export function BookmarkItem({ bookmark }: BookmarkItemProps) {
  const [deleting, setDeleting] = useState(false);
  const { deleteBookmark } = useBookmarks();

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this bookmark?')) {
      return;
    }

    try {
      setDeleting(true);
      await deleteBookmark(bookmark.id);
      toast.success('Bookmark deleted');
    } catch (error) {
      toast.error('Failed to delete bookmark');
      console.error(error);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-lg font-semibold mb-2">{bookmark.title}</h3>
      <a
        href={bookmark.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline break-all mb-4 block"
      >
        {bookmark.url}
      </a>
      <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
        <span>{new Date(bookmark.created_at).toLocaleDateString()}</span>
      </div>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition disabled:bg-gray-400"
      >
        {deleting ? 'Deleting...' : 'Delete'}
      </button>
    </div>
  );
}
