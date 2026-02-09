import React, { useState, useEffect } from "react";
import { FaRegUser, LuArrowUpDown } from "./Icons.js";
import CartDrawer from "./CartDrawer.jsx";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import fetchCartItems from "./Cart/CartItems.js";
import fetchWishlistItems from "./wishlist/WishlistItems.js";
import handleCartRemove from "./Cart/CartDelete.js";

const categories = [
  "Select Category",
  "Electronics",
  "Fashion",
  "Beauty",
  "Jewelry",
];

const Header = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Select Category");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [username, setUsername] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  // useEffect(() => {
  //   const cookieValue = Cookies.get("user");
  //   if (cookieValue) {
  //     try {
  //       const userData = JSON.parse(cookieValue);
  //       setUsername(userData.displayName || userData.email || "User");
  //     } catch (error) {
  //       console.error("Invalid user cookie:", error);
  //     }
  //   }

  //   fetchCartItems().then((items) => {
  //     setCartItems(items);
  //   });

  //   fetchWishlistItems().then((items) => {
  //     setWishlistItems(items);
  //   });
  // }, [cartItems, wishlistItems]);

  useEffect(() => {
    const cookieValue = Cookies.get("user");
    if (cookieValue) {
      try {
        const userData = JSON.parse(cookieValue);
        setUsername(userData.displayName || userData.email || "User");
      } catch (error) {
        console.error("Invalid user cookie:", error);
      }
    }

    const loadData = async () => {
      const cart = await fetchCartItems();
      setCartItems(cart);

      const wishlist = await fetchWishlistItems();
      setWishlistItems(wishlist);
    };

    loadData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log("Search:", searchValue, "Category:", selectedCategory);
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    console.log("Removed item with id:", id);
    handleCartRemove(id);
  };

  return (
    <>
      <div className="container mx-auto px-4">
        <div className="">
          <div className="py-7">
            <div className="mx-auto ">
              <div className="flex items-center justify-between gap-5">
                <div className="flex-shrink-0">
                  <Link to="/" className="text-decoration-none text-inherit">
                    <div className="flex items-center gap-2.5">
                      <img src="/Icon/asset 0.svg" alt="logo" />
                    </div>
                  </Link>
                </div>

                <div className="hidden lg:block w-full max-w-xl mx-5">
                  <form onSubmit={handleSearchSubmit} className="w-full">
                    <div className="flex items-center border-3 border-[#0989ff] bg-white">
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder="Search for Products..."
                          value={searchValue}
                          onChange={(e) => setSearchValue(e.target.value)}
                          className="w-full px-5 py-4 border-none outline-none text-sm bg-transparent placeholder-gray-400"
                        />
                      </div>

                      <div className="relative border-l border-gray-200">
                        <div
                          className={`flex items-center gap-2 px-4 py-3 cursor-pointer bg-white min-w-[140px] relative ${
                            isCategoryOpen ? "bg-gray-50" : ""
                          }`}
                          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                        >
                          <span className="text-sm text-gray-700 whitespace-nowrap">
                            {selectedCategory}
                          </span>
                          <svg
                            className={`w-3 h-2 text-gray-500 transition-transform duration-200 ${
                              isCategoryOpen ? "rotate-180" : ""
                            }`}
                            viewBox="0 0 12 8"
                            fill="none"
                          >
                            <path
                              d="M1 1L6 6L11 1"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <ul
                            className={`absolute top-full left-0 right-0 bg-white border border-gray-200 rounded shadow-lg z-50 transition-all duration-200 ${
                              isCategoryOpen
                                ? "opacity-100 visible translate-y-0"
                                : "opacity-0 invisible -translate-y-2"
                            }`}
                          >
                            {categories.map((category, index) => (
                              <li
                                key={index}
                                className={`px-4 py-2.5 cursor-pointer text-sm text-gray-700 transition-colors duration-200 hover:bg-blue-500 hover:text-white ${
                                  selectedCategory === category
                                    ? "bg-blue-500 text-white"
                                    : ""
                                }`}
                                onClick={() => {
                                  setSelectedCategory(category);
                                  setIsCategoryOpen(false);
                                }}
                              >
                                {category}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="bg-[#0989ff] border-none px-5 py-4 cursor-pointer flex items-center justify-center transition-colors duration-200 hover:bg-cyan-500"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19 19L14.65 14.65"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </form>
                </div>

                <div className="flex lg:gap-10 items-center">
                  <div className="flex-shrink-0">
                    <Link
                      to="/signin"
                      className="hidden lg:flex items-center gap-3 text-decoration-none text-inherit rounded-md transition-colors duration-200 hover:bg-gray-50"
                    >
                      <div className="flex items-center p-3 rounded-full text-black border-1 border-gray-300">
                        <FaRegUser size={22} className="mr-[-1px]" />
                      </div>
                      <div className="hidden xl:flex flex-col">
                        <span className="text-gray-500 leading-none">
                          {username ? `Hello, ${username}` : "Hello, Sign In"}
                        </span>
                        <h5 className="font-semibold text-gray-800 leading-tight m-0">
                          {username ? username : "Your Account"}
                        </h5>
                      </div>
                    </Link>
                  </div>

                  <div className="flex items-center sm:gap-4 flex-shrink-0">
                    <a
                      href="/compare"
                      className="relative hidden lg:flex items-center justify-center w-10 h-10 border-none bg-transparent cursor-pointer text-black text-decoration-none rounded-md transition-all duration-200 hover:bg-gray-50 hover:text-gray-700"
                    >
                      <LuArrowUpDown size={27} />
                    </a>

                    <Link
                      to="/wishlist"
                      className="relative flex items-center justify-center w-10 h-10 border-none bg-transparent cursor-pointer text-black text-decoration-none rounded-md transition-all duration-200 hover:bg-gray-50 hover:text-gray-700"
                    >
                      <svg
                        width="27"
                        height="27"
                        viewBox="0 0 22 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M11.239 18.8538C13.4096 17.5179 15.4289 15.9456 17.2607 14.1652C18.5486 12.8829 19.529 11.3198 20.1269 9.59539C21.2029 6.25031 19.9461 2.42083 16.4289 1.28752C14.5804 0.692435 12.5616 1.03255 11.0039 2.20148C9.44567 1.03398 7.42754 0.693978 5.57894 1.28752C2.06175 2.42083 0.795919 6.25031 1.87187 9.59539C2.46978 11.3198 3.45021 12.8829 4.73806 14.1652C6.56988 15.9456 8.58917 17.5179 10.7598 18.8538L10.9949 19L11.239 18.8538Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7.26062 5.05302C6.19531 5.39332 5.43839 6.34973 5.3438 7.47501"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-semibold w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none">
                        {wishlistItems.length}
                      </span>
                    </Link>

                    <button
                      onClick={() => setIsOpen(true)}
                      type="button"
                      className="relative flex items-center justify-center w-10 h-10 border-none bg-transparent cursor-pointer text-black rounded-md transition-all duration-200 hover:bg-gray-50 hover:text-gray-700"
                    >
                      <svg
                        width="27"
                        height="27"
                        viewBox="0 0 21 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M6.48626 20.5H14.8341C17.9004 20.5 20.2528 19.3924 19.5847 14.9348L18.8066 8.89359C18.3947 6.66934 16.976 5.81808 15.7311 5.81808H5.55262C4.28946 5.81808 2.95308 6.73341 2.4771 8.89359L1.69907 14.9348C1.13157 18.889 3.4199 20.5 6.48626 20.5Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M6.34902 5.5984C6.34902 3.21232 8.28331 1.27803 10.6694 1.27803V1.27803C11.8184 1.27316 12.922 1.72619 13.7362 2.53695C14.5504 3.3477 15.0081 4.44939 15.0081 5.5984V5.5984"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7.70365 10.1018H7.74942"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M13.5343 10.1018H13.5801"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-semibold w-[20px] h-[20px] rounded-full flex items-center justify-center leading-none">
                        {cartItems.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      className="lg:hidden relative flex items-center justify-center w-10 h-10 border-none bg-transparent cursor-pointer text-black rounded-md transition-all duration-200 hover:bg-gray-50 hover:text-gray-700"
                    >
                      <img src="/Icon/asset 63.svg" alt="" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CartDrawer
        open={isOpen}
        onClose={setIsOpen}
        cartItems={cartItems}
        onRemove={handleRemoveItem}
      />
    </>
  );
};

export default Header;
