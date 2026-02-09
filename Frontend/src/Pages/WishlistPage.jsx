import React, { useState, useEffect } from "react";
import fetchWishlistItems from "../Components/wishlist/WishlistItems";
import handleWishlistRemove from "../Components/wishlist/WishlistDelete";
import { useNavigate } from "react-router-dom";
import AddToCart from "../Components/Cart/AddToCart";
// import AddToCartWishlist from "../Components/Cart/AddToCartWishlist";

const WishlistPage = () => {
  const [WishlistProducts, setWishlistProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const items = await fetchWishlistItems();
        setWishlistProducts(items);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      }
    };

    loadWishlist();
  }, []);
  const handleAddtoCart = async (item) => {
    AddToCart(item, navigate)
    console.log("item", item);
    await handleWishlistRemove(item._id)
  }
  return (
    <>
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-10 py-20">
          <div className="text-sm text-gray-500 mb-4">
            <span className="text-[#010F1C] font-semibold text-[2.75rem] block mb-1">
              Wishlist
            </span>
            <span className="text-[#55585B] text-[1rem]">Home • Wishlist</span>
          </div>

          <div className="hidden sm:block overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100 text-sm font-semibold text-gray-600">
                <tr>
                  <th className="text-left px-5 py-3">Product</th>
                  <th className="text-center px-5 py-3">Price</th>
                  <th className="text-right px-5 py-3">Add Cart</th>
                  <th className="text-right px-5 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {WishlistProducts.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt="Headphones"
                          className="w-20 h-20 object-cover"
                        />
                        <span className="text-[#010F1c] font-medium hidden sm:block">
                          {item.title}
                        </span>
                      </div>
                    </td>
                    <td className="text-center px-5 py-4 text-[#010F1c] font-semibold">
                      ${item.price}
                    </td>
                    <td className="text-right pl-5 py-4">
                      <div className="flex justify-end items-center gap-4">
                        <div className="flex items-center bg-blue-500 hover:bg-black  px-5 py-2 font-semibold text-white">
                          <button
                            className="text-nowrap"
                            onClick={() => handleAddtoCart(item)}
                          >
                            Add To Cart
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="text-right px-5 py-4">
                      <button
                        onClick={() => handleWishlistRemove(item._id)}
                        className="text-sm text-gray-400 hover:text-red-500"
                      >
                        × <span className="ml-1">Remove</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="block sm:hidden space-y-4">
            {WishlistProducts.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 p-4 rounded-md shadow-sm"
              >
                <div className="flex gap-4 items-center">
                  <div className="flex items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <p>{item.title}</p>
                  </div>

                  <div className="flex-1">
                    <h5 className="font-semibold text-base">{item.title}</h5>
                    <p className="text-gray-700 text-sm">
                      Price: ${item.price}
                    </p>
                    <div className="flex items-center justify-between mt-2 quantity-remove-stack">
                      <div className="flex items-center bg-blue-500 hover:bg-black  px-5 py-2 font-semibold text-white">
                        <button
                          className="text-nowrap"
                          onClick={() => AddToCart(item, navigate)}
                        >
                          Add To Cart
                        </button>
                      </div>
                      <button
                        onClick={() => handleWishlistRemove(item._id)}
                        className="text-sm text-gray-500 hover:text-red-500"
                      >
                        × Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center bg-white hover:bg-blue-500 border-1 border-gray-300 text-[#010F1C] hover:text-white hover:border-0 px-5 py-2 font-semibold w-fit">
            <button>Go To Cart</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default WishlistPage;
