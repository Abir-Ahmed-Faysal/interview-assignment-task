import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-7xl font-bold text-blue-600 mb-4">404</h1>
          <p className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</p>
        </div>

        <p className="text-lg text-gray-600 mb-8">
          Sorry, the page you're looking for doesn't exist. Let's get you back to the dashboard.
        </p>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block w-full px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Back to Dashboard
          </Link>
          <p className="text-sm text-gray-500">
            Need help? Contact support
          </p>
        </div>
      </div>
    </div>
  );
}
