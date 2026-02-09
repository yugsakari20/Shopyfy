import React, { useEffect, useState } from "react";
import { Edit } from "lucide-react";
import { usePaginated } from "../hooks";
import { formatCurrency } from "../utils";

export default function OrdersView({ orders, updateOrder, addOrder }) {
  const { current, page, setPage, total } = usePaginated(orders, 10);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    productName: "",
    qty: 1,
    total: 0,
    status: "pending",
  });

  useEffect(() => {
    if (!editing)
      setForm({ productName: "", qty: 1, total: 0, status: "pending" });
  }, [editing]);

  function submit() {
    if (editing) {
      updateOrder(editing, form);
      setEditing(null);
    } else {
      addOrder(form);
    }
  }

  function getStatusBgColor(status) {
    switch (status) {
      case "delivered":
        return "bg-green-500";
      case "shipped":
        return "bg-yellow-500";
      case "processing":
        return "bg-black";
      case "pending":
      default:
        return "bg-red-500";
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold">Orders</div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditing(null)}
            className="px-3 py-1 border-1 border-gray-300 font-semibold hover:border-transparent hover:bg-blue-500 hover:text-white duration-500"
          >
            New Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <div className="bg-white overflow-auto">
            <table className="w-full text-left border border-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-xs text-gray-500">Order</th>
                  <th className="p-3 text-xs text-gray-500">Qty</th>
                  <th className="p-3 text-xs text-gray-500">Total</th>
                  <th className="p-3 text-xs text-gray-500">Status</th>
                  <th className="p-3 text-xs text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {current.map((o) => (
                  <tr key={o.id} className="border-t border-gray-300">
                    <td className="p-3">{o.productName}</td>
                    <td className="p-3">{o.qty}</td>
                    <td className="p-3">{formatCurrency(o.total)}</td>
                    <td className="p-3">
                      <span
                        className={`inline-block w-[75px] px-2 py-1 rounded text-white text-xs font-semibold capitalize ${getStatusBgColor(o.status)}`}
                      >
                        {o.status}
                      </span>

                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditing(o.id);
                            setForm(o);
                          }}
                          className="p-2 border-1 flex items-center gap-1 hover:bg-blue-500 hover:text-white hover:border-transparent duration-500"
                        >
                          <Edit size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="text-sm text-gray-700 font-semibold">
              Page {page} of {total}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(1)}
                className="px-3 py-1 font-semibold bg-blue-500 text-white hover:bg-black duration-500"
              >
                First
              </button>
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 font-semibold bg-blue-500 text-white hover:bg-black duration-500"
              >
                Prev
              </button>
              <button
                onClick={() => setPage((p) => Math.min(total, p + 1))}
                className="px-3 py-1 font-semibold bg-blue-500 text-white hover:bg-black duration-500"
              >
                Next
              </button>
              <button
                onClick={() => setPage(total)}
                className="px-3 py-1 font-semibold bg-blue-500 text-white hover:bg-black duration-500"
              >
                Last
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white p-4 border border-gray-300">
            <div className="font-semibold mb-2">
              {editing ? "Edit Order" : "New Order"}
            </div>
            <div className="space-y-2">
              <div className="flex gap-2 items-center justify-between">
                <label className="text-nowrap font-semibold">
                  Product Name :
                </label>
                <input
                  value={form.productName}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, productName: e.target.value }))
                  }
                  className="w-full border px-2 py-1 border-gray-300 focus:outline-0 max-w-[360px]"
                  placeholder="Product name"
                />
              </div>
              <div className="flex gap-2 items-center justify-between">
                <label className="text-nowrap font-semibold">
                  Order Qty :
                </label>
                <input
                  type="number"
                  value={form.qty}
                  onChange={(e) =>
                    setForm((s) => ({
                      ...s,
                      qty: Number(e.target.value),
                      total:
                        Number(e.target.value) * (s.total / (s.qty || 1) || 0),
                    }))
                  }
                  className="w-full border px-2 py-1 border-gray-300 focus:outline-0 max-w-[360px]"
                  placeholder="Qty"
                />
              </div>
              <div className="flex gap-2 items-center justify-between">
                <label className="text-nowrap font-semibold">
                  Order Price :
                </label>
                <input
                  type="number"
                  value={form.total}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, total: Number(e.target.value) }))
                  }
                  className="w-full border px-2 py-1 border-gray-300 focus:outline-0 max-w-[360px]"
                  placeholder="Total"
                />
              </div>
              <div className="flex gap-2 items-center justify-between">
                <label className="text-nowrap font-semibold">
                  Order Status :
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, status: e.target.value }))
                  }
                  className="w-full border px-2 py-1 border-gray-300 focus:outline-0 max-w-[360px]"
                >
                  <option value="pending">pending</option>
                  <option value="processing">processing</option>
                  <option value="shipped">shipped</option>
                  <option value="delivered">delivered</option>
                </select>
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={submit}
                  className="px-3 py-1 font-semibold bg-blue-500 text-white hover:bg-black duration-500"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setEditing(null);
                    setForm({
                      productName: "",
                      qty: 1,
                      total: 0,
                      status: "pending",
                    });
                  }}
                  className="px-3 py-1 font-semibold hover:bg-blue-500 text-white bg-black duration-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
