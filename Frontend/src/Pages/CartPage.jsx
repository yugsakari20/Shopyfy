import React, { useState, useEffect } from "react";
import fetchCartItems from "../Components/Cart/CartItems";
import CartMethods from "../utils/Cart.Method";
import handleCartRemove from "../Components/Cart/CartDelete";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import ValidCoupons from "../helpers/ValidCoupen";

const CartPage = () => {
  const [cartProducts, setCartProducts] = useState([]);

  const [shipping, setShipping] = useState("flat");
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const totalPrice = cartProducts.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setSubtotal(totalPrice);
  }, [cartProducts]);

  useEffect(() => {
    let shippingCost = 0;
    const FlatShippingFee = 20;
    const LocalShippingFee = 25;
    const FreeShippingFee = 0;
    if (shipping === "flat") shippingCost = FlatShippingFee;
    else if (shipping === "local") shippingCost = LocalShippingFee;
    else if (shipping === "free") shippingCost = FreeShippingFee;

    if (subtotal < 200 && shipping === "free") {
      setShipping("flat");
    }

    const newTotal = subtotal + shippingCost - discount;
    setTotal(newTotal > 0 ? newTotal : 0);

    fetchCartItems().then((items) => {
      setCartProducts(items);
    });
  }, [shipping, subtotal, discount, cartProducts]);

  const handleClearCart = async () => {
    const cookieValue = Cookies.get("user");
    if (!cookieValue) return [];

    const parsedUser = JSON.parse(cookieValue);
    const userId = parsedUser.uid;
    await CartMethods.ClearCart(userId);
    // Optionally refresh the cart UI
    const updatedCart = await fetchCartItems();
    setCartProducts(updatedCart);
  };

  const handleQuantityChange = (id, type) => {
    setCartProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity:
              type === "increase"
                ? item.quantity + 1
                : item.quantity > 1
                  ? item.quantity - 1
                  : 1,
          }
          : item
      )
    );
  };

  const coupons = ValidCoupons

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    const foundCoupon = coupons.find((c) => c.code === code);
    let discountValue = 0;

    if (foundCoupon) {
      if (foundCoupon.type === "percent") {
        const percentDiscount = (subtotal * foundCoupon.value) / 100;
        discountValue = percentDiscount;
        setDiscount(percentDiscount);
      } else if (foundCoupon.type === "flat") {
        discountValue = foundCoupon.value;
        setDiscount(foundCoupon.value);
      }
      let CookiesValue = {
        DiscountType: foundCoupon.type,
        DiscountValue: discountValue,
      };

      Cookies.set("DiscountApply", JSON.stringify(CookiesValue), { expires: 0.041 });
      setCouponError("");
    } else {
      setDiscount(0);
      setCouponError("Invalid coupon code.");
    }
  };

  const handleCheckout = () => {
    const getOrder = {
      total: total, shipping: shipping, discount: discount
    }
    Cookies.set("getOrder", JSON.stringify(getOrder), { expires: 1 })
    navigate("/checkout")
  };
  return (
    <main className="container mx-auto px-4">
      <div className="bg-white py-10 px-4 lg:px-20">
        <div className="text-sm text-gray-500 mb-4">
          <span className="text-[#010F1C] font-semibold text-[2.75rem] block mb-1">
            Shopping Cart
          </span>
          <span className="text-[#55585B] text-[1rem]">
            Home • Shopping Cart
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-2/3">
            <div className="hidden sm:block overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-100 text-sm font-semibold text-gray-600">
                  <tr>
                    <th className="text-left px-5 py-3">Product</th>
                    <th className="text-center px-5 py-3">Price</th>
                    <th className="text-right px-5 py-3">Quantity</th>
                    <th className="text-right px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {cartProducts.map((item) => (
                    <tr key={item._id} className="border-b border-gray-200">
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
                          <div className="flex items-center border rounded-full px-3 py-1 text-[#010F1c]">
                            <button
                              className="px-2"
                              onClick={() =>
                                handleQuantityChange(item.id, "decrease")
                              }
                            >
                              −
                            </button>
                            <span className="px-2">{item.quantity}</span>
                            <button
                              className="px-2"
                              onClick={() =>
                                handleQuantityChange(item.id, "increase")
                              }
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="text-right px-5 py-4">
                        <button
                          className="text-sm text-gray-400 hover:text-red-500"
                          onClick={() => handleCartRemove(item._id)}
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
              {cartProducts.map((item) => (
                <div
                  key={item._id}
                  className="border border-gray-200 p-4 rounded-md shadow-sm"
                >
                  <div className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h5 className="font-semibold text-base">{item.title}</h5>
                      <p className="text-gray-700 text-sm">
                        Price: ${item.price}
                      </p>
                      <div className="flex items-center justify-between mt-2 quantity-remove-stack">
                        <div className="flex items-center border rounded-full px-3 py-1">
                          <button
                            className="px-2"
                            onClick={() =>
                              handleQuantityChange(item.id, "decrease")
                            }
                          >
                            −
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button
                            className="px-2"
                            onClick={() =>
                              handleQuantityChange(item.id, "increase")
                            }
                          >
                            +
                          </button>
                        </div>
                        <button className="text-sm text-red-500">
                          × Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col justify-center gap-4">
              <div className="flex justify-center sm:justify-start">
                <p className="text-center sm:text-start">Coupon Code:</p>
              </div>
              <div className="flex justify-between items-center flex-col sm:flex-row">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="border border-gray-300 px-5 py-2 w-full max-w-64 focus:outline-none"
                  />
                  <button
                    className="bg-black text-white px-5 font-semibold hover:bg-blue-500"
                    onClick={handleApplyCoupon}
                  >
                    Apply
                  </button>
                </div>

                {couponError && (
                  <p className="text-sm text-red-500 mt-1">{couponError}</p>
                )}
                {discount > 0 && (
                  <div className="flex item-center items-center ml-3">
                    <p className="text-xl font-medium text-green-600">
                      Coupon applied: −${discount.toFixed(2)}
                    </p>
                  </div>
                )}

                <button
                  className="ml-auto mt-5 mx-auto sm:mt-0 sm:mx-0 border border-gray-300 font-semibold px-6 py-2 text-gray-700 hover:bg-blue-500 hover:border-blue-500 hover:text-white"
                  onClick={handleClearCart}
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/3 shadow-lg p-6 bg-white">
            <div className="text-lg font-semibold text-[#010F1C] mb-4 flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="border-t border-gray-300 pt-4">
              <p className="text-sm font-medium mb-2">Shipping</p>
              <div className="space-y-2 text-md font-medium text-[#55585B]">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="shipping"
                    value="flat"
                    checked={shipping === "flat"}
                    onChange={(e) => setShipping(e.target.value)}
                  />
                  <p>
                    Flat rate: <span className="text-blue-600">$20.00</span>
                  </p>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="shipping"
                    value="local"
                    checked={shipping === "local"}
                    onChange={(e) => setShipping(e.target.value)}
                  />
                  <p>
                    Local pickup: <span className="text-blue-600">$25.00</span>
                  </p>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="shipping"
                    value="free"
                    checked={shipping === "free"}
                    onChange={(e) => setShipping(e.target.value)}
                    disabled={subtotal < 200}
                  />
                  Free shipping
                </label>
                {subtotal < 200 && (
                  <p className="text-xs text-red-500 ml-6">
                    * Free shipping only for orders above $200
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 border-t border-gray-300 pt-4 text-lg font-semibold text-gray-800">
              <div className="flex flex-col">
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span
                    className={`${discount > 0 ? "text-green-500" : "text-[#010F1C]"
                      }`}
                  >
                    ${discount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              className="w-full mt-6 bg-black text-white py-3 hover:bg-blue-500 font-semibold"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
