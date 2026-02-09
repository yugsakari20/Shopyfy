import React from "react";

const orders = [
  {
    id: "#2245",
    title: "How can i share ?",
    status: "Pending",
    action: "Invoice",
    statusColor: "text-purple-500",
  },
  {
    id: "#2220",
    title: "Send money, but not working",
    status: "Cancel",
    action: "Reply",
    statusColor: "text-red-500",
  },
  {
    id: "#2125",
    title: "Balance error",
    status: "Resolved",
    action: "Invoice",
    statusColor: "text-green-500",
  },
  {
    id: "#2124",
    title: "How to decline bid",
    status: "On Hold",
    action: "Status",
    statusColor: "text-yellow-500",
  },
];


const MyOrderUi = () => {
  return (
    <div className="w-full xl:w-[69%] max-w-[900px] bg-white shadow-xl px-8 pb-8">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 hidden sm:table">
          <thead>
            <tr className="text-left text-sm font-semibold text-gray-700">
              <th className="px-6 py-4 border-b border-gray-200">Order Id</th>
              <th className="px-6 py-4 border-b border-gray-200">
                Product Title
              </th>
              <th className="px-6 py-4 border-b border-gray-200">Status</th>
              <th className="px-6 py-4 border-b border-gray-200">View</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="text-sm text-gray-800">
                <td className="px-6 py-4 border-b border-gray-200 font-semibold text-blue-600">
                  {order.id}
                </td>
                <td className="px-6 py-4 border-b border-gray-200">
                  {order.title}
                </td>
                <td
                  className={`px-6 py-4 border-b font-medium border-gray-200 ${order.statusColor}`}
                >
                  {order.status}
                </td>
                <td className="px-6 py-4 border-b border-gray-200">
                  <button className="px-4 py-1 w-[78px] border border-gray-300 rounded hover:bg-gray-100 transition">
                    {order.action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="sm:hidden space-y-4 mt-4">
          {orders.map((order, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 text-sm shadow-sm"
            >
              <div className="flex justify-between flex-wrap mb-2">
                <span className="text-gray-500 font-medium">Order Id:</span>
                <span className="text-blue-600 font-semibold">{order.id}</span>
              </div>
              <div className="flex justify-between flex-wrap mb-2">
                <span className="text-gray-500 font-medium">Product:</span>
                <span className="text-gray-800">{order.title}</span>
              </div>
              <div className="flex justify-between flex-wrap mb-2">
                <span className="text-gray-500 font-medium">Status:</span>
                <span className={`font-medium ${order.statusColor}`}>{order.status}</span>
              </div>
              <div className="flex justify-between flex-wrap">
                <span className="text-gray-500 font-medium">Action:</span>
                <button className="px-4 py-1 border border-gray-300 rounded hover:bg-gray-100 transition">
                  {order.action}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyOrderUi;
