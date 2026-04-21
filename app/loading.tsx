export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Skeleton */}
        <div className="text-center mb-12">
          <div className="h-14 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-3/4 mx-auto mb-4 animate-pulse"></div>
          <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-2/3 mx-auto mb-2 animate-pulse"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-1/2 mx-auto animate-pulse"></div>
        </div>

        {/* Search Bar Skeleton */}
        <div className="mb-10">
          <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-100 rounded-xl max-w-md mx-auto mb-4 animate-pulse"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-1/4 mx-auto animate-pulse"></div>
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 animate-pulse">
              <div className="w-14 h-14 bg-gradient-to-r from-gray-200 to-gray-100 rounded-full mb-4"></div>
              <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg mb-3 w-3/4"></div>
              <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg mb-4 w-1/2"></div>
              <div className="space-y-2 mb-5">
                <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-full"></div>
                <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-5/6"></div>
              </div>
              <div className="h-10 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
