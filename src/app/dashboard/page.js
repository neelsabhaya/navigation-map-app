'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  // Protect route - redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">🗺️ Navigation Map</h1>
            <p className="text-gray-600 mt-1">Welcome, {user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Map Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🗺️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Map</h2>
            <p className="text-gray-600 mb-4">View interactive map and navigate</p>
            <Link
              href="/map"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg inline-block transition"
            >
              Open Map →
            </Link>
          </div>

          {/* Routes Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🛣️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Routes</h2>
            <p className="text-gray-600 mb-4">Plan your journey with distance & cost</p>
            <Link
              href="/map"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg inline-block transition"
            >
              Plan Route →
            </Link>
          </div>

          {/* Settings Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl mb-4">⚙️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Settings</h2>
            <p className="text-gray-600 mb-4">Manage your account preferences</p>
            <Link
              href="/settings"
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg inline-block transition"
            >
              Go to Settings →
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Account Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-600 text-sm">Email Address</p>
              <p className="text-lg font-semibold text-gray-800">{user.email}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Account Created</p>
              <p className="text-lg font-semibold text-gray-800">
                {new Date(user.metadata.creationTime).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Last Signin</p>
              <p className="text-lg font-semibold text-gray-800">
                {new Date(user.metadata.lastSignInTime).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">User ID</p>
              <p className="text-lg font-semibold text-gray-800 font-mono text-xs">
                {user.uid}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
