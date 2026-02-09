import React, { useState } from "react";
import { Edit, Trash, X, Copy, ArrowLeft, ArrowRight } from "lucide-react";
import { usePaginated } from "../hooks";
import { formatCurrency } from "../utils";
import axios from "axios";
import ProductMethods from "../utils/Product.Method";
import toast from "react-hot-toast";

export default function ProductsView({ products, addProduct }) {
  const { current, page, setPage, total } = usePaginated(products, 8);
  const [editing, setEditing] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [productID, setProductID] = useState("");
  const [uploading, setUploading] = useState(false);
  const [mainImage, setMainImage] = useState("");
  const [thumbnails, setThumbnails] = useState(["", "", "", ""]);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    id: "",
    image: "",
    name: "",
    category: "",
    price: 0,
    oldPrice: 0,
    description: "",
    sale: false,
    stock: 0,
    thumbnails: ["", "", "", ""],
  });

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (!form.category.trim()) newErrors.category = "Category is required";
    if (form.price <= 0) newErrors.price = "Price must be greater than 0";
    if (form.stock < 0) newErrors.stock = "Stock cannot be negative";
    if (!form.image.trim()) newErrors.image = "Main image is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const SaveToMongoDB = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const ProductData = {
        productId: form.id || form._id,
        image: form.image,
        name: form.name,
        category: form.category,
        price: form.price,
        oldPrice: form.oldPrice,
        description: form.description,
        sale: form.sale,
        stock: form.stock,
        thumbnails: form.thumbnails.filter((t) => t !== ""),
      };

      const res = await ProductMethods.CreateProduct(ProductData);

      if (res.Product) {
        toast.success("Product saved successfully!")
        // alert("Product saved successfully!");
        window.location.reload();
      } else {
        alert("Failed to save Product: " + (res.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error saving product:", error);
      alert("An error occurred while saving the product");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(productID);
    alert("Copied Product ID!");
  };

  const generateProductID = () =>
    `PROD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  const handleNewProduct = () => {
    const id = generateProductID();
    setProductID(id);
    setForm({
      id: "",
      image: "",
      name: "",
      category: "",
      price: 0,
      oldPrice: 0,
      description: "",
      sale: false,
      stock: 0,
      thumbnails: ["", "", "", ""],
    });
    setErrors({});
    setOpenModal(true);
  };

  const uploadToCloudinary = async (file, folder) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "shofyCluodnary");
    formData.append("folder", folder);

    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/ddfcyn93x/image/upload`,
      formData
    );
    return res.data.secure_url;
  };

  const handleMainImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const url = await uploadToCloudinary(file, productID);
    setMainImage(url);
    setUploading(false);
  };

  const handleThumbnailUpload = async (e, index) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file, `${productID}/thumbnail`);
      setThumbnails((prev) => {
        const newArr = [...prev];
        newArr[index] = url;
        return newArr;
      });
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Thumbnail upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const saveProduct = async () => {
    if (!mainImage || thumbnails.includes("")) {
      alert("Please upload main image and all thumbnails");
      return;
    }

    try {
      const newProduct = {
        id: productID,
        name: form.name || productID,
        image: mainImage,
        mainImage,
        thumbnails: thumbnails.filter(t => t !== ""),
        category: form.category,
        price: form.price,
        oldPrice: form.oldPrice,
        description: form.description,
        sale: form.sale,
        stock: form.stock,
      };

      addProduct(newProduct);
      setOpenModal(false);
      setProductID("");
      setMainImage("");
      setThumbnails(["", "", "", ""]);
      setForm({
        id: "",
        image: "",
        name: "",
        category: "",
        price: 0,
        oldPrice: 0,
        description: "",
        sale: false,
        stock: 0,
        thumbnails: ["", "", "", ""],
      });
    } catch (error) {
      console.error("Error saving product:", error);
      alert("An error occurred while saving the product");
    }
  };

  const RemoveProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await ProductMethods.DeleteProduct(id);
        alert("Product deleted successfully!");
        window.location.reload();
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("An error occurred while deleting the product");
      }
    }
  };
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold">Products</div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditing(null);
              handleNewProduct();
            }}
            className="px-3 py-1 font-semibold bg-blue-500 text-white hover:bg-black duration-500"
          >
            New Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-3">
          <div className="bg-white overflow-auto border-1 border-gray-300">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-md text-gray-500">Product</th>
                  <th className="p-3 text-md text-gray-500">Price</th>
                  <th className="p-3 text-md text-gray-500">Stock</th>
                  <th className="p-3 text-md text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {current.map((p) => (
                  <tr key={p.id} className="border-t border-gray-400">
                    <td className="p-3">
                      {p.name}
                      <div className="text-xs text-gray-400">
                        SKU: {p.productId}
                      </div>
                    </td>
                    <td className="p-3">{formatCurrency(p.price)}</td>
                    <td className="p-3">{p.stock}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditing(p.id);
                            setForm({
                              id: p.productId || p.id,
                              image: p.mainImage || p.image || "",
                              name: p.name || "",
                              category: p.category || "",
                              price: p.price || 0,
                              oldPrice: p.oldPrice || 0,
                              description: p.description || "",
                              sale: p.sale || false,
                              stock: p.stock || 0,
                              thumbnails: p.thumbnails || ["", "", "", ""],
                            });
                            setErrors({});
                          }}
                          className="px-3 py-2 border flex items-center gap-1 hover:border-transparent hover:bg-blue-500 hover:text-white duration-500"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          className="px-3 py-2 border text-red-600 hover:border-transparent hover:bg-black hover:text-white duration-500"
                          onClick={() => RemoveProduct(p.productId)}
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

          <div className="mt-3 flex items-center justify-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className={`p-1 border ${page === 1
                ? "text-gray-400 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-200"
                }`}
            >
              <ArrowLeft />
            </button>

            {Array.from({ length: total }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`px-3 py-1 border ${page === num
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-200"
                  }`}
              >
                {num}
              </button>
            ))}

            <button
              disabled={page === total}
              onClick={() => setPage((p) => Math.min(total, p + 1))}
              className={`p-1 border ${page === total
                ? "text-gray-400 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-200"
                }`}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-xl">
            <h2 className="text-lg font-semibold mb-4">Create Product</h2>

            <div className="mb-3 flex items-center gap-2">
              <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                {productID}
              </span>
              <button
                onClick={copyToClipboard}
                className="p-1 border border-gray-400 rounded"
              >
                <Copy size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-400 px-3 py-2 outline-none"
                  placeholder="Enter product name"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full border border-gray-400 px-3 py-2 outline-none"
                  placeholder="Enter category"
                />
                {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Price
                </label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                  className="w-full border border-gray-400 px-3 py-2 outline-none"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
                {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Stock
                </label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) || 0 })}
                  className="w-full border border-gray-400 px-3 py-2 outline-none"
                  placeholder="0"
                  min="0"
                />
                {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
              </div>
            </div>

            <div className="mb-3 border-1 border-gray-300 py-2 px-4">
              <label className="block mb-1">Main Image</label>
              <input
                type="file"
                onChange={handleMainImageUpload}
                className="border-1 border-gray-300 py-1 px-3"
              />
              {mainImage && (
                <img src={mainImage} className="mt-2 w-32 h-32 object-cover" />
              )}
              {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2">
              {thumbnails.map((thumb, i) => (
                <div key={i} className="border-1 border-gray-300 py-2 px-4">
                  <label className="block mb-1">Thumbnail {i + 1}</label>
                  <input
                    type="file"
                    onChange={(e) => handleThumbnailUpload(e, i)}
                  />
                  {thumb && (
                    <img src={thumb} className="mt-2 w-24 h-24 object-cover" />
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setOpenModal(false)}
                className="px-4 py-2 border border-gray-300 text-black hover:text-white hover:bg-blue-500 hover:border-transparent"
              >
                Cancel
              </button>
              <button
                disabled={!mainImage || thumbnails.includes("") || uploading || !form.name || !form.category || form.price <= 0}
                onClick={saveProduct}
                className="px-4 py-2 bg-blue-500 text-white transition hover:bg-black disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-1 mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Edit Product
              </h2>
              <button
                onClick={() => setEditing(null)}
                className="text-gray-500 hover:text-red-500 transition"
              >
                <X />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    ProductID
                  </label>
                  <input
                    type="text"
                    value={form.id}
                    onChange={(e) =>
                      setForm({ ...form, id: e.target.value })
                    }
                    className="w-full border border-gray-400 px-3 py-2  outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-gray-400  px-3 py-2 outline-none"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full border px-3 py-2 border-gray-400 outline-none"
                  />
                  {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Price
                    </label>
                    <input
                      type="number"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: parseFloat(e.target.value) })
                      }
                      className="w-full border px-3 py-2 border-gray-400 outline-none"
                    />
                    {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Old Price
                    </label>
                    <input
                      type="number"
                      value={form.oldPrice}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          oldPrice: parseFloat(e.target.value),
                        })
                      }
                      className="w-full border  px-3 py-2 border-gray-400 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Stock
                  </label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: parseInt(e.target.value) })
                    }
                    className="w-full border  px-3 py-2  border-gray-400 outline-none"
                  />
                  {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="checkbox"
                    checked={form.sale}
                    onChange={(e) =>
                      setForm({ ...form, sale: e.target.checked })
                    }
                    className="h-4 w-4 text-blue-500  inputtype"
                  />
                  <label className="text-sm text-gray-700">On Sale</label>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Main Image URL
                  </label>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) =>
                      setForm({ ...form, image: e.target.value })
                    }
                    className="w-full border  px-3 py-2 border-gray-400   outline-none"
                  />
                  {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
                  {form.image && (
                    <img
                      src={form.image}
                      alt="Main Product"
                      className="mt-2 w-28 h-28 object-cover border-gray-400 border"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Thumbnails
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {form.thumbnails.map((thumb, index) => (
                      <div key={index}>
                        <input
                          type="text"
                          placeholder={`Thumbnail ${index + 1}`}
                          value={thumb}
                          onChange={(e) => {
                            const newThumbnails = [...form.thumbnails];
                            newThumbnails[index] = e.target.value;
                            setForm({ ...form, thumbnails: newThumbnails });
                          }}
                          className="w-full border border-gray-400 px-2 py-1 outline-none"
                        />
                        {thumb && (
                          <img
                            src={thumb}
                            alt={`Thumbnail ${index + 1}`}
                            className="mt-1 w-20 h-20 object-cover border-gray-400 border"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={4}
                className="w-full border  px-3 py-2 border-gray-400 outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-1">
              <button
                onClick={() => setEditing(null)}
                className="px-5 py-2 bg-white border-gray-400 border-1 text-black hover:bg-black hover:text-white hover:border-transparent transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setEditing(null);
                  SaveToMongoDB();
                }}
                className="px-5 py-2  bg-blue-500 text-white hover:bg-black transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
