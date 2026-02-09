import { useState } from 'react'
import Products from "../Components/Products";
import SidebarFilter from "../Components/SidebarFilter";

const ProductPage = () => {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [_, setSortOption] = useState("");


  const resetFilters = () => {
    setPriceRange([0, 1000]);
    setOnSaleOnly(false);
    setInStockOnly(false);
    setSelectedCategory("");
    setSortOption("");
  };
  return (
    <div className="container mx-auto px-4">
      <div className="pt-24 bg-white">
        <div className="text-sm text-gray-500 mb-4">
          <span className="text-[#010F1C] font-semibold text-[2.75rem] block mb-1">
            Shop Products
          </span>
          <span className="text-[#55585B] text-[1rem]">
            Home • Shop Products
          </span>
        </div>
      </div>
      <div className="container mx-auto px-4 pt-10">
        <div className="flex flex-col lg:flex-row w-full gap-10">
          <div className="pb-10 lg:max-w-[350px] w-full">
            <SidebarFilter
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              onSaleOnly={onSaleOnly}
              setOnSaleOnly={setOnSaleOnly}
              inStockOnly={inStockOnly}
              setInStockOnly={setInStockOnly}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              resetFilters={resetFilters}
            />
          </div>
          <div className="w-full">
            <Products
              priceRange={priceRange}
              onSaleOnly={onSaleOnly}
              inStockOnly={inStockOnly}
              selectedCategory={selectedCategory}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

