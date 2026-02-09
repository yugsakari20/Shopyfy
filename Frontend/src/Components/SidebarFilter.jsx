import React from "react";
import { Star } from "lucide-react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

const SidebarFilter = ({
  priceRange,
  setPriceRange,
  onSaleOnly,
  setOnSaleOnly,
  inStockOnly,
  setInStockOnly, selectedCategory, setSelectedCategory, resetFilters
}) => {
  const categories = [
    { name: "Headphones", count: 3 },
    { name: "Mobile Tablets", count: 3 },
    { name: "CPU Heat Pipes", count: 2 },
    { name: "Smart Watch", count: 3 },
    { name: "Bluetooth", count: 2 },
    { name: "Clothing", count: 4 },
    { name: "Bags", count: 2 },
    { name: "Shoes", count: 2 },
    { name: "Discover Skincare", count: 2 },
    { name: "Beauty of Skin", count: 2 },
    { name: "Awesome Lip Care", count: 2 },
    { name: "Facial Care", count: 2 },
    { name: "Bracelets", count: 3 },
    { name: "Earrings", count: 3 },
    { name: "Necklaces", count: 2 },
  ];

  const topProducts = [
    {
      name: "Gaming Headphone",
      rating: 4,
      price: "$90.00",
      img: "/Image/product/headphone-5.webp",
      count: 5,
    },
    {
      name: "Apple iPad Air",
      rating: 4,
      price: "$899.00",
      img: "/Image/product/ipad-1.webp",
      count: 5,
    },
    {
      name: "Decool Air Cooler",
      rating: 4,
      price: "$160.00",
      img: "/Image/product/cpu-1.webp",
      count: 5,
    },
    {
      name: "Antec Air Cooler",
      rating: 5,
      price: "$80.00",
      img: "/Image/product/cpu-5.webp",
      count: 5,
    },
  ];

  const brands = [
    { img: "/Image/brand-1.webp" },
    { img: "/Image/brand-2.webp" },
    { img: "/Image/brand-3.webp" },
    { img: "/Image/brand-4.webp" },
    { img: "/Image/brand-5.webp" },
    { img: "/Image/brand-6.webp" },
    { img: "/Image/brand-7.webp" },
    { img: "/Image/brand-8.webp" },
  ];

  return (
    <div className="w-full py-4 rounded-lg bg-white space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Price Filter</h3>
        <div className="my-5">
          <RangeSlider
            min={0}
            max={1000}
            step={10}
            value={priceRange}
            onInput={setPriceRange}
          />
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-gray-700">$0 - $1000</span>
          <span className="text-gray-700">{`Selected Range : $${priceRange[0]} - ${priceRange[1]}`}</span>
        </div>
      </div>

      <div>
        <h3 className="font-semibold pb-1 border-b border-gray-300">
          Product Status
        </h3>
        <div className="space-y-2 text-sm py-3">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="inputtype"
              checked={onSaleOnly}
              onChange={(e) => setOnSaleOnly(e.target.checked)}
            />  On sale
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="inputtype"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />  In Stock
          </label>
        </div>
      </div>

      <div>
        <h3 className="font-semibold pb-1 border-b border-gray-300">
          Categories
        </h3>
        <div className="max-h-50 overflow-y-auto pb-3 mt-7 space-y-2 text-sm">
          {categories.map((cat, i) => (
            <div
              key={i}
              className={`flex justify-between cursor-pointer ${selectedCategory === cat.name ? "text-blue-600 font-semibold" : "text-gray-500"}`}
              onClick={() => setSelectedCategory(cat.name === selectedCategory ? "" : cat.name)} // toggle
            >
              <ul className="text-gray-500 list-disc pl-5 font-medium">
                <li>{cat.name}</li>
              </ul>
              <p className="border-1 border-gray-200 rounded-md hover:border-0">
                <span className="text-sm font-medium px-2 text-gray-500 hover:text-white hover:bg-blue-600 rounded-md">
                  {cat.count}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold pb-1 border-b border-gray-300">
          Top Rated Products
        </h3>
        <div className="space-y-3 py-3">
          {topProducts.map((p, i) => (
            <div key={i} className="flex gap-3 items-center">
              <div className="bg-gray-200">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-20 h-20 object-cover"
                />
              </div>
              <div className="text-sm flex flex-col space-y-1">
                <div className="flex gap-2 items-center">
                  <div className="flex text-yellow-500">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        fill={idx < p.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                  <p className="text-gray-700">({p.count})</p>
                </div>
                <p className="font-medium">{p.name}</p>
                <p className="text-gray-600">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold pb-1 border-b border-gray-300">
          Popular Brands
        </h3>
        <div className="grid grid-cols-2 gap-2 py-3">
          {brands.map((b, i) => (
            <div key={i} className="p-2 text-center font-script text-sm mt-1">
              <img src={b.img} alt="" />
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold pb-1 border-b border-gray-300">
          Reset Filter
        </h3>
        <div className="py-3" onClick={resetFilters}>
          <button className="w-fit bg-black border-0 text-white py-2 px-4 hover:bg-white hover:text-black hover:border-1 border-black">
            Reset Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default SidebarFilter;
