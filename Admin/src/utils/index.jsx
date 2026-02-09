function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}
function saveToLS(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
function loadFromLS(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (e) {
    return fallback;
  }
}
function formatCurrency(n) {
  return `₹${Number(n).toLocaleString()}`;
}

const sampleProducts = () => [
  {
    id: uid("p"),
    name: "Wireless Headphones",
    price: 2499,
    stock: 120,
    sku: "WH-01",
  },
  {
    id: uid("p"),
    name: "Mechanical Keyboard",
    price: 3499,
    stock: 75,
    sku: "MK-88",
  },
  { id: uid("p"), name: "USB-C Charger", price: 799, stock: 300, sku: "UC-20" },
  { id: uid("p"), name: "4K Monitor", price: 18999, stock: 20, sku: "4K-27" },
];

const sampleUsers = () => [
  {
    id: uid("u"),
    name: "Aarti Sharma",
    email: "aarti@example.com",
    role: "customer",
  },
  {
    id: uid("u"),
    name: "Rahul Patel",
    email: "rahul@example.com",
    role: "customer",
  },
  {
    id: uid("u"),
    name: "Admin One",
    email: "admin@example.com",
    role: "admin",
  },
];

function sampleOrders(products) {
  const orders = [];
  const now = new Date();
  for (let i = 0; i < 200; i++) {
    const daysAgo = Math.floor(Math.random() * 365);
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    date.setDate(date.getDate() - daysAgo);
    const product = products[Math.floor(Math.random() * products.length)];
    const qty = Math.max(1, Math.floor(Math.random() * 4));
    const total = product.price * qty;
    orders.push({
      id: uid("o"),
      productId: product.id,
      productName: product.name,
      qty,
      total,
      createdAt: date.toISOString(),
      status: ["pending", "processing", "shipped", "delivered"][
        Math.floor(Math.random() * 4)
      ],
      customer: "Guest",
    });
  }
  return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function aggregateSales(orders, range = "monthly") {
  const map = new Map();
  function keyForDate(d) {
    const date = new Date(d);
    if (range === "daily") return date.toISOString().slice(0, 10);
    if (range === "weekly") {
      const temp = new Date(date.getTime());
      temp.setHours(0, 0, 0, 0);
      temp.setDate(temp.getDate() + 3 - ((temp.getDay() + 6) % 7));
      const week1 = new Date(temp.getFullYear(), 0, 4);
      const weekNo =
        1 +
        Math.round(
          ((temp - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7
        );
      return `${temp.getFullYear()}-W${String(weekNo).padStart(2, "0")}`;
    }
    if (range === "monthly")
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}`;
    if (range === "yearly") return `${date.getFullYear()}`;
    return date.toISOString().slice(0, 10);
  }
  orders.forEach((o) => {
    const k = keyForDate(o.createdAt);
    map.set(k, (map.get(k) || 0) + o.total);
  });
  return Array.from(map.entries())
    .map(([k, v]) => ({ label: k, value: Math.round(v) }))
    .sort((a, b) => (a.label > b.label ? 1 : -1));
}

export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100">
      {children}
    </span>
  );
}

export {
  uid,
  saveToLS,
  loadFromLS,
  formatCurrency,
  sampleProducts,
  sampleUsers,
  sampleOrders,
  aggregateSales,
};
