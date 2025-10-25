'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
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

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl mb-4">⚙️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Settings</h2>
            <p className="text-gray-600 mb-4">Manage your account preferences</p>
            <button className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition">
              Go to Settings →
            </button>
          </div>
        </div>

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
              <p className="text-lg font-semibold text-gray-800 font-mono text-xs break-all">
                {user.uid}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
