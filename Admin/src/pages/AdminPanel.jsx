import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Dashboard from "../components/Dashboard";
import UsersView from "../components/UsersView";
import ProductsView from "../components/ProductsView";
import OrdersView from "../components/OrdersView";
import InventoryView from "../components/InventoryView";
import {
  loadFromLS,
  saveToLS,
  uid,
  sampleProducts,
  sampleUsers,
  sampleOrders,
  aggregateSales,
} from "../utils";
import ProductMethods from "../utils/Product.Method";

export default function AdminPanel() {
  const [products, setProducts] = useState(() =>
    loadFromLS("ap_products", sampleProducts())
  );
  const [users, setUsers] = useState(() =>
    loadFromLS("ap_users", sampleUsers())
  );
  const [orders, setOrders] = useState(() =>
    loadFromLS("ap_orders", sampleOrders(sampleProducts()))
  );

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const result = await ProductMethods.FetchProducts()
        setProducts(result || []);
      } catch (err) {
        console.error("Error loading products:", err);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => saveToLS("ap_products", products), [products]);
  useEffect(() => saveToLS("ap_users", users), [users]);
  useEffect(() => saveToLS("ap_orders", orders), [orders]);

  const [view, setView] = useState("dashboard");
  const [query, setQuery] = useState("");

  const [range, setRange] = useState("monthly");
  const salesData = useMemo(
    () => aggregateSales(orders, range),
    [orders, range]
  );

  function addProduct(p) {
    setProducts((s) => [{ id: uid("p"), ...p }, ...s]);
  }

  function addOrder(order) {
    setOrders((s) => [
      { id: uid("o"), createdAt: new Date().toISOString(), ...order },
      ...s,
    ]);
  }
  function updateOrder(id, changes) {
    setOrders((s) => s.map((o) => (o.id === id ? { ...o, ...changes } : o)));
  }

  function addUser(u) {
    setUsers((s) => [{ id: uid("u"), ...u }, ...s]);
  }
  function updateUser(id, changes) {
    setUsers((s) => s.map((u) => (u.id === id ? { ...u, ...changes } : u)));
  }
  function removeUser(id) {
    setUsers((s) => s.filter((u) => u.id !== id));
  }

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku?.toLowerCase().includes(query.toLowerCase())
  );
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );
  const filteredOrders = orders.filter(
    (o) =>
      o.productName.toLowerCase().includes(query.toLowerCase()) ||
      o.status.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="flex">
        <Sidebar view={view} setView={setView} />
        <div className="flex-1 p-6">
          <Topbar query={query} setQuery={setQuery} />

          <div className="mt-6">
            {view === "dashboard" && (
              <Dashboard
                salesData={salesData}
                range={range}
                setRange={setRange}
                products={products}
                orders={orders}
                addOrder={addOrder}
              />
            )}
            {view === "users" && (
              <UsersView
                users={filteredUsers}
                addUser={addUser}
                updateUser={updateUser}
                removeUser={removeUser}
              />
            )}
            {view === "products" && (
              <ProductsView
                products={filteredProducts}
                addProduct={addProduct}
              />
            )}
            {view === "orders" && (
              <OrdersView
                orders={filteredOrders}
                updateOrder={updateOrder}
                addOrder={addOrder}
              />
            )}
            {view === "inventory" && <InventoryView products={products} />}
          </div>
        </div>
      </div>
    </div>
  );
}
