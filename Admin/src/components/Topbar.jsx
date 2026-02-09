import React from "react";
import { Search as SearchIcon } from "lucide-react";

export default function Topbar({ query, setQuery }) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-2xl font-semibold">Admin Panel</div>
      <div className="flex items-center gap-3">
        <div className="flex items-center bg-white px-3 py-2 rounded shadow-sm border">
          <SearchIcon size={16} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users, products, orders..." className="ml-2 outline-none" />
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-600">Admin</div>
          <div className="w-8 h-8 rounded-full bg-gray-200" />
        </div>
      </div>
    </div>
  );
}