'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import { fetchUsers, type User } from './query-client';

export function DashboardContent() {
  const [searchInput, setSearchInput] = useState('');

  // Using TanStack Query - data is prefetched on server, hydrated on client
  const { data: users = [], isLoading, error } = useQuery<User[], Error>({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });

  // Filter users based on search
  const filteredUsers = users.filter(user =>
    user?.name.toLowerCase().includes(searchInput.toLowerCase()) ||
    user?.email.toLowerCase().includes(searchInput.toLowerCase())
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mb-6 text-5xl">⚠️</div>
          <p className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</p>
          <p className="text-gray-600 mb-6">
            {error instanceof Error ? error.message : 'Unable to fetch users. Please try again.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Frontend Developers
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Discover and connect with talented frontend developers
          </p>
          <p className="text-sm text-gray-500">
            Built with Next.js • SSR + Prefetch • TanStack Query
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-10">
          <SearchBar value={searchInput} onChange={handleSearch} />
          <p className="text-center text-gray-500 text-sm mt-3">
            {isLoading ? '⏳ Loading users...' : `📊 ${filteredUsers.length} user${filteredUsers.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        {/* Users Grid */}
        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-2xl font-semibold text-gray-900 mb-2">
              {searchInput ? 'No users found' : 'Start searching'}
            </p>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchInput
                ? `No results for "${searchInput}". Try another search term.`
                : 'Use the search box above to find users by name or email.'}
            </p>
            {searchInput && (
              <button
                onClick={() => setSearchInput('')}
                className="px-6 py-2.5 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
              >
                Clear Search
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}


