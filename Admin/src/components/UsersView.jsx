import React, { useEffect, useState } from "react";
import { Edit, Trash } from "lucide-react";
import { usePaginated } from "../hooks";

export default function UsersView({ users, addUser, updateUser, removeUser }) {
  const { current, page, setPage, total } = usePaginated(users, 8);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "customer" });

  useEffect(() => {
    if (!editing) setForm({ name: "", email: "", role: "customer" });
  }, [editing]);

  function submit() {
    if (editing) {
      updateUser(editing, form);
      setEditing(null);
    } else addUser(form);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold">USERS</div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditing(null)}
            className="px-3 py-1 border-1 border-gray-300 font-semibold hover:border-transparent hover:bg-blue-500 hover:text-white duration-500"
          >
            New User
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <div className="bg-white overflow-auto border-1 border-gray-300">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-xs text-gray-500">Name</th>
                  <th className="p-3 text-xs text-gray-500">Email</th>
                  <th className="p-3 text-xs text-gray-500">Role</th>
                  <th className="p-3 text-xs text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {current.map((u) => (
                  <tr key={u.id} className="border-t border-gray-300">
                    <td className="p-3">{u.name}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3">{u.role}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditing(u.id);
                            setForm(u);
                          }}
                          className="px-3 py-2 border flex items-center gap-1 hover:border-transparent hover:bg-blue-500 hover:text-white duration-500"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => removeUser(u.id)}
                          className="px-3 py-2 border text-red-600 hover:border-transparent hover:bg-black hover:text-white duration-500"
                        >
                          <Trash size={14} />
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
          <div className="bg-white p-4 border-1 border-gray-300">
            <div className="font-semibold mb-2">
              {editing ? "Edit User" : "New User"}
            </div>
            <div className="space-y-2">
              <div className="flex gap-2 items-center justify-between">
                <label className="text-nowrap font-semibold">User Name :</label>
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, name: e.target.value }))
                  }
                  className="w-full border px-2 py-1 border-gray-300 focus:outline-0 max-w-[390px]"
                  placeholder="Full name"
                />
              </div>
              <div className="flex gap-2 items-center justify-between">
                <label className="text-nowrap font-semibold">
                  User Email :
                </label>
                <input
                  value={form.email}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, email: e.target.value }))
                  }
                  className="w-full border px-2 py-1 border-gray-300 focus:outline-0 max-w-[390px]"
                  placeholder="Email"
                />
              </div>
              <div className="flex gap-2 items-center justify-between">
                <label className="text-nowrap font-semibold">User type :</label>
                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, role: e.target.value }))
                  }
                  className="w-full border px-2 py-1 border-gray-300 focus:outline-0 max-w-[390px]"
                >
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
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
                    setForm({ name: "", email: "", role: "customer" });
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
