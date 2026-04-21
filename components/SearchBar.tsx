/* eslint-disable @typescript-eslint/no-explicit-any */
export default function SearchBar({ value, onChange }: { value: string, onChange: (e: any) => void }) {
  return (
    <div className="relative max-w-2xl mx-auto">
      <input
        type="text"
        placeholder="Search by name or email..."
        className="w-full px-5 py-4 pl-14 text-lg font-medium text-gray-900 rounded-xl border-2 border-gray-300 bg-white shadow-md focus:border-blue-600 focus:ring-2 focus:ring-blue-300 outline-none transition-all placeholder-gray-400"
        value={value}
        onChange={onChange}
      />
      <span className="absolute left-4 top-4 text-blue-600 text-xl">🔍</span>
    </div>
  );
}
