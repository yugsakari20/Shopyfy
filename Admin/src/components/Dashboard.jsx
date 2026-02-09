import React from "react";
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend, BarChart, Bar } from "recharts";
import { Plus } from "lucide-react";
import { formatCurrency } from "../utils";

function StatCard({ title, value, desc }) {
  return (
    <div className="bg-white p-4 rounded shadow-sm flex flex-col">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
      <div className="text-xs text-gray-400 mt-2">{desc}</div>
    </div>
  );
}

function aggregateTopProducts(orders) {
  const m = new Map();
  orders.forEach((o) => m.set(o.productName, (m.get(o.productName) || 0) + o.total));
  return Array.from(m.entries()).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 8);
}

export default function Dashboard({ salesData, range, setRange, products, orders}) {
  const totalSales = salesData.reduce((s, it) => s + it.value, 0);
  const totalOrders = orders.length;

  return (
    <div>
      <div className="grid grid-cols-3 gap-4">
        <StatCard title="Total Sales" value={formatCurrency(totalSales)} desc={`${salesData.length} periods`} />
        <StatCard title="Orders" value={totalOrders} desc="Total orders" />
        <StatCard title="Products" value={products.length} desc="Active products" />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-4 rounded shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Sales ({range})</div>
            <div className="flex items-center gap-2">
              <select value={range} onChange={(e) => setRange(e.target.value)} className="border rounded px-2 py-1">
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
              <button className="px-3 py-1 border rounded flex items-center gap-2"><Plus size={14} /> New Order</button>
            </div>
          </div>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <div className="font-semibold mb-2">Recent Orders</div>
          <div className="space-y-3 max-h-64 overflow-auto">
            {orders.slice(0, 6).map((o) => (
              <div key={o.id} className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{o.productName}</div>
                  <div className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString()} • {o.qty} pcs</div>
                </div>
                <div className="text-sm font-semibold">{formatCurrency(o.total)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-6">
        <div className="col-span-3 bg-white p-4 rounded shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold">Sales Breakdown</div>
            <div className="text-sm text-gray-500">Top products by revenue</div>
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aggregateTopProducts(orders)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
