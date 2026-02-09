// import { productActions } from "./product";
import { useState, useEffect } from "react";
import {
  LayoutGrid,
  Menu,
  ChevronDown,
  ChevronRight,
  HeartOff,
} from "lucide-react";
import ProductModal from "./ProductModal";
import { useNavigate } from "react-router-dom";
import AddToCart from "./Cart/AddToCart";
import AddToWishlist from "./wishlist/AddToWishlist";
import ProductMethod from "../utils/Products.Methods";
import handleWishlistRemove from "./wishlist/WishlistDelete";
import WishlistItemsByID from "./wishlist/WishlistItemsByID";

const ProductCard = ({ product, gridLayout, onView }) => {
  const [showIcons, setShowIcons] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [tooltip, setTooltip] = useState({
    text: "",
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    (async () => {
      const item = await WishlistItemsByID(product._id);
      setIsWishlisted(!!item);
    })();
  }, [product._id]);

  const navigate = useNavigate();

  const handleMouseMove = (e, label) => {
    setTooltip({
      text: label,
      x: e.clientX + 25,
      y: e.clientY - 7,
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  const handleActionClick = async (label) => {
    switch (label) {
      case "View Product":
        onView?.();
        break;

      case "Add To Cart":
        AddToCart(product, navigate);
        break;

      case "Add To Wishlist":
        await AddToWishlist(product, navigate);
        setIsWishlisted(true);
        break;

      case "Remove From Wishlist":
        await handleWishlistRemove(product._id);
        setIsWishlisted(false);
        break;

      default:
        console.warn("Unhandled action:", label);
    }
  };
  
  const productActions = [
    { icon: "/Icon/ProductCart.svg", label: "Add To Cart" },
    { icon: "/Icon/eye.svg", label: "View Product" },
    isWishlisted
      ? { icon: <HeartOff size={24} />, label: "Remove From Wishlist" }
      : { icon: "/Icon/productwishlist.svg", label: "Add To Wishlist" },
  ];

  return (
    <>
      <div
        className={`group border border-gray-200 hover:shadow-lg w-full transition duration-1000 flex flex-col md:${gridLayout} ${
          gridLayout !== "flex-col" ? "mt-10" : ""
        }`}
        onMouseEnter={() => setShowIcons(true)}
        onMouseLeave={() => setShowIcons(false)}
      >
        <div className="relative bg-gray-200 md:flex-shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className={`${
              gridLayout !== "flex-col" ? "md:w-80 md:h-70" : "w-full h-80"
            } object-contain`}
          />

          <div className="relative">
            <div
              className={`absolute left-0 top-[-200px] flex flex-col gap-2 transition-opacity duration500 ${
                showIcons ? "opacity-100 left-6" : "opacity-0"
              }`}
            >
              {productActions.map((action, i) => (
                <button
                  key={i}
                  className="bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
                  onMouseMove={(e) => handleMouseMove(e, action.label)}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => handleActionClick(action.label)}
                >
                  {typeof action.icon === "string" ? (
                    <img
                      src={action.icon}
                      alt={action.label}
                      className="size-6"
                    />
                  ) : (
                    action.icon
                  )}
                </button>
              ))}
            </div>

            {tooltip.visible && (
              <div
                className="fixed z-50 px-2 py-1 text-xs text-white bg-gray-800 rounded shadow pointer-events-none transition-opacity duration-150"
                style={{
                  top: tooltip.y,
                  left: tooltip.x,
                  opacity: tooltip.visible ? 1 : 0,
                }}
              >
                {tooltip.text}
              </div>
            )}
          </div>

          <p className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-4 py-2">
            {Math.round(
              ((product.oldPrice - product.price) / product.oldPrice) * 100
            )}
            %
          </p>
        </div>

        <div
          className={`mt-4 md:mt-0 md:ml-4 p-4 text-start ${
            gridLayout !== "flex-col" ? "md:px-10" : ""
          }`}
        >
          <p className="text-sm text-gray-500">{product.category}</p>
          <h3
            className={`font-semibold ${
              gridLayout === "flex-col" ? "text-sm" : "text-lg"
            }`}
          >
            {product.name}
          </h3>

          <div className="flex justify-start mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-yellow-500 text-lg">
                ★
              </span>
            ))}
          </div>

          <div className="mt-2">
            <span className="text-lg font-bold text-gray-900">
              ${product.price}
            </span>
            <span className="line-through text-gray-400 ml-2">
              ${product.oldPrice}
            </span>
          </div>

          <div
            className={`mt-2 max-w-full ${
              gridLayout === "flex-col" ? "hidden" : "block"
            }`}
          >
            <span className="text-lg font-medium text-gray-600 line-clamp-3">
              {product.description}
            </span>
          </div>

          <div
            className={`mt-3 ${gridLayout === "flex-col" ? "hidden" : "block"}`}
          >
            <div
              className="bg-black text-white font-semibold w-fit py-2 px-4 duration500 hover:bg-blue-600"
              onClick={() => AddToCart(product, navigate)}
            >
              <button>Add To Cart</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

function ProductTopBar({
  gridLayout,
  setGridLayout,
  totalItems,
  sortOption,
  setSortOption,
}) {
  const sortOptions = [
    "Default Sorting",
    "Low to High",
    "High to Low",
    "On Sale",
  ];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between pb-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            className={`transition-colors p-1 border ${
              gridLayout === "flex-col"
                ? "text-black border-black"
                : "text-gray-400 hover:text-gray-700"
            }`}
            onClick={() => setGridLayout("flex-col")}
          >
            <LayoutGrid />
          </button>

          <button
            className={`transition-colors p-1 border ${
              gridLayout === "flex-row"
                ? "text-black border-black"
                : "text-gray-400 hover:text-gray-700"
            }`}
            onClick={() => setGridLayout("flex-row")}
          >
            <Menu />
          </button>
        </div>

        <p className="text-md text-gray-600">{`Showing 1–${
          gridLayout == "flex-col" ? "9" : "4"
        } of ${totalItems} results`}</p>
      </div>

      <div className="mt-3 md:mt-0 relative w-48">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full border border-gray-300 text-sm font-medium text-gray-800 px-3 py-2 cursor-pointer focus:outline-none appearance-none"
        >
          {sortOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-500 text-xs">
          <ChevronDown />
        </span>
      </div>
    </div>
  );
}

const Products = ({
  priceRange,
  onSaleOnly,
  inStockOnly,
  selectedCategory,
}) => {
  const [gridLayout, setGridLayout] = useState("flex-col");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("Default Sorting");
  const [viewProduct, setViewProduct] = useState(null);
  const [productItem, setProductItem] = useState([]);
  const [_, setLoading] = useState(true);

  const itemsPerPage = gridLayout === "flex-col" ? 9 : 4;

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const products = await ProductMethod.GetAllProduct();
      setProductItem(products);
      setLoading(false);
    };

    getProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [gridLayout, selectedCategory]);

  let filteredProducts = productItem.filter(
    (p) =>
      p.price >= priceRange[0] &&
      p.price <= priceRange[1] &&
      (selectedCategory ? p.category === selectedCategory : true)
  );

  //  Filter by "On Sale"
  if (onSaleOnly) {
    filteredProducts.sort((a, b) => {
      const discountPercent = (p) =>
        p.sale && p.oldPrice ? ((p.oldPrice - p.price) / p.oldPrice) * 100 : 0;

      return discountPercent(b) - discountPercent(a);
    });
  }

  //  Filter by "In Stock"
  if (inStockOnly) {
    filteredProducts = filteredProducts.filter((p) => p.stock > 0);
  }

  //  Sort
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "Low to High") return a.price - b.price;
    if (sortOption === "High to Low") return b.price - a.price;
    if (sortOption === "On Sale") {
      const discountPercent = (p) =>
        p.sale ? ((p.oldPrice - p.price) / p.oldPrice) * 100 : 0;
      return discountPercent(b) - discountPercent(a);
    }
    return 0;
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = sortedProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <>
      <ProductTopBar
        gridLayout={gridLayout}
        setGridLayout={setGridLayout}
        totalItems={filteredProducts.length}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />

      <div
        className={`${
          gridLayout === "flex-col"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "grid grid-cols-1"
        }`}
      >
        {currentItems.map((item, index) => (
          <ProductCard
            key={index}
            product={item}
            gridLayout={gridLayout}
            onView={() => setViewProduct(item)}
          />
        ))}
      </div>

      <div className="flex justify-start gap-2 mt-6 pb-10">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-10 h-10 flex items-center justify-center border  text-sm font-medium
        ${
          currentPage === i + 1
            ? "bg-blue-500 text-white border-blue-500"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`w-10 h-10 flex items-center justify-center border 
      ${
        currentPage === totalPages
          ? "text-gray-300 border-gray-200 cursor-not-allowed"
          : "text-gray-700 border-gray-300 hover:bg-gray-100"
      }`}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {viewProduct && (
        <ProductModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
        />
      )}
    </>
  );
};

export default Products;
