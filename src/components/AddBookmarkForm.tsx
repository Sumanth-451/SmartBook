'use client';

import { useBookmarks } from '@/hooks/useBookmarks';
import { useState } from 'react';
import toast from 'react-hot-toast';

export function AddBookmarkForm() {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const { addBookmark } = useBookmarks();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!url.trim() || !title.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      await addBookmark(url, title);
      setUrl('');
      setTitle('');
      toast.success('Bookmark added successfully!');
    } catch (error) {
      toast.error('Failed to add bookmark');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Add a New Bookmark</h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Bookmark title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
          disabled={loading}
        />
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
        >
          {loading ? 'Adding...' : 'Add Bookmark'}
        </button>
      </div>
    </form>
  );
}
