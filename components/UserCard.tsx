'use client';

import { useRouter } from 'next/navigation';

export default function UserCard({ user }: { user: any }) {
  const router = useRouter();

  const handleViewProfile = () => {
    router.push(`/profile/${user.id}`);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 hover:border-blue-200 group">
      <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
        {user.name.charAt(0).toUpperCase()}
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">{user.name}</h3>
      <p className="text-sm text-blue-600 font-medium mb-4 line-clamp-1">{user.company?.name || 'Company'}</p>
      
      <div className="space-y-2 text-sm text-gray-600 mb-5">
        <p className="flex items-center gap-2 truncate">
          <span className="text-lg">📧</span>
          <span className="truncate">{user.email}</span>
        </p>
        <p className="flex items-center gap-2 truncate">
          <span className="text-lg">🌐</span>
          <span className="truncate">{user.website || 'N/A'}</span>
        </p>
      </div>

      <button onClick={handleViewProfile} className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm hover:shadow-md">
        View Profile
      </button>
    </div>
  );
}
