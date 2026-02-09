import React from "react";
import { TrendingUp, User, Box, ShoppingCart, Settings, LogOut } from "lucide-react";

export default function Sidebar({ view, setView }) {
  const items = [
    { id: "dashboard", icon: <TrendingUp size={18} />, label: "Dashboard" },
    { id: "users", icon: <User size={18} />, label: "Users" },
    { id: "products", icon: <Box size={18} />, label: "Products" },
    { id: "orders", icon: <ShoppingCart size={18} />, label: "Orders" },
    { id: "inventory", icon: <Settings size={18} />, label: "Inventory" },
  ];

  return (
    <aside className="w-64 border-r bg-white min-h-screen p-4">
      <div className="flex items-center gap-2 px-2">
        <div className="flex items-center gap-2.5">
          <img src="/asset 0.svg" alt="logo" />
        </div>
      </div>
      <nav className="mt-6 space-y-1">
        {items.map((it) => (
          <button key={it.id} onClick={() => setView(it.id)} className={`w-full text-left px-3 py-2 rounded flex items-center gap-3 hover:bg-gray-50 ${view === it.id ? "bg-indigo-50 border-l-4 border-indigo-500" : ""}`}>
            <span className="text-indigo-600">{it.icon}</span>
            <span className="flex-1">{it.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-6 px-2">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded bg-red-50 text-red-600 hover:bg-red-100"><LogOut size={16} /> Logout</button>
      </div>
    </aside>
  );
}