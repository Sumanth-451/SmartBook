'use client';

import { useAuth } from '@/hooks/useAuth';

export function AuthButton() {
  const { user, loading, signInWithGoogle, logout } = useAuth();

  if (loading) {
    return (
      <button disabled className="px-4 py-2 bg-gray-300 text-gray-700 rounded">
        Loading...
      </button>
    );
  }

  if (user) {
    return (
      <button
        onClick={logout}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Logout
      </button>
    );
  }

  return (
    <button
      onClick={signInWithGoogle}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
    >
      Sign in with Google
    </button>
  );
}
