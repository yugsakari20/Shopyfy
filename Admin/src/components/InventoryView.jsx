import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import ProductMethods from "../utils/Product.Method";

export default function InventoryView() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const data = await ProductMethods.FetchProducts();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleStockChange = async (action, product, e) => {
    const { _id, stock } = product;
    let updatedStock = stock;

    switch (action) {
      case "decrease":
        updatedStock = Math.max(0, stock - 1);
        break;
      case "increase":
        updatedStock = stock + 1;
        break;
      case "input":
        if (!e) return;
        const inputValue = Number(e.target.value);
        if (isNaN(inputValue) || inputValue < 0) return;
        updatedStock = inputValue;
        break;
      default:
        console.warn("Unknown stock action:", action);
        return;
    }

    await ProductMethods.UpdateProduct(_id, { stock: updatedStock });

    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p._id === _id ? { ...p, stock: updatedStock } : p
      )
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold">Inventory</div>
        <div className="text-sm text-gray-500">Adjust stock quantities</div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 border border-gray-300">
                Product
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 border border-gray-300">
                SKU
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 border border-gray-300">
                Price
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-600 border border-gray-300">
                Stock
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t">
                <td className="px-4 py-2 border border-gray-300">{p.name}</td>
                <td className="px-4 py-2 border border-gray-300 text-gray-500 text-sm">
                  {p.productId}
                </td>
                <td className="px-4 py-2 border border-gray-300">₹{p.price}</td>
                <td className="px-4 py-2 border border-gray-300 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleStockChange("decrease", p)}
                      className="p-1 border border-gray-300 hover:bg-blue-500 hover:border-transparent hover:text-white duration-300"
                    >
                      <Minus />
                    </button>

                    <input
                      type="number"
                      value={p.stock}
                      onChange={(e) => handleStockChange("input", p, e)}
                      className="w-12 text-center font-semibold text-gray-800 border border-gray-300 py-1 focus:outline-0
                        [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />

                    <button
                      onClick={() => handleStockChange("increase", p)}
                      className="p-1 border border-gray-300 hover:bg-blue-500 hover:border-transparent hover:text-white duration-300"
                    >
                      <Plus />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}