import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { X } from "lucide-react"
import fetchCartItems from "../Components/Cart/CartItems";
import CheckLogin from "../utils/CheckLogin";
import OrderMethods from "../utils/OrderMethod";
import ValidCoupons from "../helpers/ValidCoupen";
import toast from "react-hot-toast";

const CheckoutPage = () => {
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [selectedMethod, setSelectedMethod] = useState("");
  const [Paymentok, setPaymentok] = useState(false)
  const [showModal, setShowModal] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const [BillingAddress, setBillingAddress] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    country: "",
    streetAddress: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
    email: "",
    orderNotes: ""
  })

  const [shipping, setShipping] = useState("flat");
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [paymentID, _] = useState("")

  let cookie = JSON.parse(Cookies.get("getOrder"))
  const navigate = useNavigate()

  useEffect(() => {
    const totalPrice = wishlistProducts.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setSubtotal(totalPrice);
  }, [wishlistProducts]);

  useEffect(() => {
    const FlatShippingFee = 20;
    const LocalShippingFee = 25;
    const FreeShippingFee = 0;

    let shippingCost = 0;
    if (shipping === "flat") shippingCost = FlatShippingFee;
    else if (shipping === "local") shippingCost = LocalShippingFee;
    else if (shipping === "free") shippingCost = FreeShippingFee;

    if (subtotal < 200 && shipping === "free") {
      setShipping("flat");
    }

    const calculatedTotal = subtotal + shippingCost - discount;
    setTotal(calculatedTotal > 0 ? calculatedTotal : 0);
  }, [shipping, subtotal, discount]);

  useEffect(() => {
    fetchCartItems().then((items) => {
      setWishlistProducts(items);
      setShipping(cookie.shipping)
      setDiscount(cookie.discount)
    });
  }, [])

  const coupons = ValidCoupons

  const applyCoupon = () => {

    if (!cookie.discount) {
      const code = couponCode.trim().toUpperCase();
      const foundCoupon = coupons.find((c) => c.code === code);

      if (foundCoupon) {
        if (foundCoupon.type === "percent") {
          const percentDiscount = (subtotal * foundCoupon.value) / 100;
          setDiscount(percentDiscount);
        } else if (foundCoupon.type === "flat") {
          setDiscount(foundCoupon.value);
        }
        setCouponError("");
      } else {
        setDiscount(0);
        setCouponError("Invalid coupon code.");
      }
    } else {
      toast.error(`Token Already Applied..`)
    }
  };

  const handleSelect = (method) => {
    setSelectedMethod(method);
    setShowModal(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault()
    setPaymentok(true)
  }

  const handlePlaceOrder = async () => {
    // console.log("BillingAddress", BillingAddress);
    // console.log("cookie", cookie);
    // console.log("wishlistProducts", wishlistProducts);

    let action = "Order"
    let user = CheckLogin(navigate, action);

    if (!user) {
      toast.error("You must be logged in to Place Order")
      return;
    }
    if (BillingAddress) {
      if (!BillingAddress.firstName || !BillingAddress.email || !BillingAddress.phone || !BillingAddress.lastName) {
        toast.error("Please fill in all required billing details before proceeding.");
        return
      }
    }
    if (!selectedMethod) {
      toast.error("Please Select Payment Method");
      return
    }
    if (!paymentID) {
      toast.error("Please Fill Your transactionID Or Transaction Number")
      return
    }

    const orders = wishlistProducts.map((product) => ({
      userId: user.uid,
      productId: product._id,
      name: product.name,
      category: product.category,
      image: product.image,
      price: product.price,
      oldPrice: product.oldPrice,
      description: product.description,
      sale: product.sale,
      stock: product.stock,
      rating: product.rating,
      reviewsCount: product.reviewsCount,
      gallery: product.gallery,
      quantity: product.quantity,
      billingDetails: BillingAddress,
      discount: cookie.discount,
      shippingType: cookie.shipping,
      paymentmethod: selectedMethod,
      paymentTrasactionID: paymentID
    }));

    console.log("Orders to send:", orders);

    await OrderMethods.CreateOrder(orders)
    toast.success("Order placed successfully!");
  }

  return (
    <main>
      <section className="bg-[#eff1f5] py-24">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="text-left mb-10">
            <h2 className="text-[#010F1C] font-semibold text-[2.75rem] block mb-1">
              Checkout
            </h2>
            <div className="text-[#55585B] text-[1rem]">Home • Checkout</div>
          </div>

          <div className="mb-8 space-y-2">
            <div className="border border-dashed border-[#d9d9d9] py-2 px-4 text-sm text-gray-700">
              Returning customer?{" "}
              <Link to='/signin' className="text-blue-600 underline hover:no-underline">
                Click here to login
              </Link>
            </div>
            <div className="border border-dashed border-[#d9d9d9] py-2 px-4 text-sm text-gray-700">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="mr-4 border px-2 py-1 border-dashed border-gray-300 text-black focus:outline-0"
                placeholder="Enter coupon code"
              />
              Have a coupon?{" "}
              <span
                className="text-blue-600 underline cursor-pointer"
                onClick={applyCoupon}
              >
                Apply Coupon
              </span>
              {couponError && (
                <p className="text-sm text-red-500 mt-1">{couponError}</p>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white p-8">
              <h3 className="text-xl font-semibold mb-6">Billing Details</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                <div>
                  <label className="block mb-1 font-medium">First Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={BillingAddress.firstName}
                    onChange={(e) =>
                      setBillingAddress({ ...BillingAddress, firstName: e.target.value })
                    }
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Last Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={BillingAddress.lastName}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, lastName: e.target.value })}
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">
                    Company name (optional)
                  </label>
                  <input
                    type="text"
                    value={BillingAddress.companyName}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, companyName: e.target.value })}
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">
                    Country / Region
                  </label>
                  <input
                    type="text"
                    value={BillingAddress.country}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, country: e.target.value })}
                    placeholder="United States (US)"
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">
                    Street address
                  </label>
                  <input
                    type="text"
                    value={BillingAddress.streetAddress}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, streetAddress: e.target.value })}
                    placeholder="House number and street name"
                    className="w-full border border-gray-300  px-3 py-2 mb-3 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={BillingAddress.apartment}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, apartment: e.target.value })}
                    placeholder="Apartment, suite, unit, etc. (optional)"
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">Town / City</label>
                  <input
                    type="text"
                    value={BillingAddress.city}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, city: e.target.value })}
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">
                    State
                  </label>
                  <input
                    type="text"
                    value={BillingAddress.state}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, state: e.target.value })}
                    placeholder="New York"
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">
                    Postcode / ZIP
                  </label>
                  <input
                    type="number"
                    value={BillingAddress.postalCode}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, postalCode: e.target.value })}
                    placeholder="10001"
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">Phone <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    required
                    value={BillingAddress.phone}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, phone: e.target.value })}
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">
                    Email address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={BillingAddress.email}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, email: e.target.value })}
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">
                    Order notes (optional)
                  </label>
                  <textarea
                    rows="4"
                    value={BillingAddress.orderNotes}
                    onChange={(e) => setBillingAddress({ ...BillingAddress, orderNotes: e.target.value })}
                    className="w-full border border-gray-300  px-3 py-2 focus:outline-none"
                    placeholder="Notes about your order..."
                  ></textarea>
                </div>
              </form>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-8 text-sm">
                <h3 className="text-[26px] font-bold mb-4">Your Order</h3>
                <div className="space-y-4">
                  <div className="flex justify-between font-medium border-b border-gray-300 pb-2 text-[1rem]">
                    <span>Product</span>
                    <span>Total</span>
                  </div>

                  {wishlistProducts.map((item) => (
                    <div
                      className="flex justify-between text-[1rem]"
                      key={item.id}
                    >
                      <p className="text-[#55585B]">
                        {item.name}{" "}
                        <span className="font-bold text-[#010F1C]">
                          x {item.quantity}
                        </span>
                      </p>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}

                  <div className="border-t border-b border-gray-300 py-3 flex flex-col gap-3">
                    <div className="flex justify-between">
                      <span className="font-medium">Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-start">
                    <span className="font-medium">Shipping</span>
                    <div className="">
                      <p className="text-sm font-medium mb-2">
                        Choose Shipping
                      </p>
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
                            Flat rate:{" "}
                            <span className="text-blue-600">$20.00</span>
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
                            Local pickup:{" "}
                            <span className="text-blue-600">$25.00</span>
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
                  </div>

                  <div className="flex justify-between font-semibold border-t border-gray-300 pt-3">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-b border-gray-300 pb-6">
                  <div className="flex flex-col gap-4 mt-5">
                    {["card", "paypal", "cod", "bank", "upi"].map((method) => (
                      <label
                        key={method}
                        onClick={() => handleSelect(method)}
                        className="flex items-center justify-between border border-gray-300 w-full px-4 py-3 cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="payment"
                            checked={selectedMethod === method}
                            readOnly
                            className="scale-125 accent-black"
                          />
                          <span className="font-semibold text-[#444]">
                            {method === "card" && "Credit / Debit Card"}
                            {method === "paypal" && "PayPal"}
                            {method === "cod" && "Cash on Delivery"}
                            {method === "bank" && "Bank Transfer"}
                            {method === "upi" && "UPI / Google Pay"}
                          </span>
                        </div>
                        <div className="text-[#444]">
                          {method === "card" && "Pay securely with your card"}
                          {method === "paypal" && "Pay via your PayPal account"}
                          {method === "cod" && "Pay when you receive the order"}
                          {method === "bank" && "Pay directly to our bank account"}
                          {method === "upi" && "Instant payment via UPI"}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex gap-2 items-center">
                  <input type="checkbox" id="agree" className="inputtype mr-2" />
                  <label htmlFor="agree text-gray-600 font-medium text-[1rem]">
                    I have read and agree to the website terms.
                  </label>
                </div>

                <button className="mt-6 w-full bg-blue-600 hover:bg-black text-white text-sm font-medium py-3  transition" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>
      {showModal && selectedMethod === "card" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
          <div className="bg-white p-6 shadow-lg w-[400px]">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold mb-4">Enter Card Details</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-lg font-bold mb-4"
              >
                <X />
              </button>
            </div>
            <div>
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowModal(false);
                }}
              >
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardDetails.number}
                  onChange={(e) =>
                    setCardDetails({ ...cardDetails, number: e.target.value })
                  }
                  className="border border-gray-300 p-2 focus:outline-0"
                />
                <input
                  type="text"
                  placeholder="Cardholder Name"
                  value={cardDetails.name}
                  onChange={(e) =>
                    setCardDetails({ ...cardDetails, name: e.target.value })
                  }
                  className="border border-gray-300 p-2 focus:outline-0"
                />
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardDetails.expiry}
                    onChange={(e) =>
                      setCardDetails({ ...cardDetails, expiry: e.target.value })
                    }
                    className="border border-gray-300 p-2 w-1/2 focus:outline-0"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    value={cardDetails.cvv}
                    onChange={(e) =>
                      setCardDetails({ ...cardDetails, cvv: e.target.value })
                    }
                    className="border border-gray-300 p-2 w-1/2 focus:outline-0"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-gray-300 font-semibold hover:bg-black hover:text-white duration500 w-1/2"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white font-semibold hover:bg-black duration500  w-1/2"
                  >
                    Submit Payment
                  </button>
                </div>
              </form>
            </div>
            <div>
              <form action="" onSubmit={handlePaymentSubmit} className="flex gap-2 mt-4">
                <input type="text" className="border-1 border-gray-300 py-1 px-2 w-[80%] focus:outline-0" placeholder="Enter Your Transaction Number" />
                <button type="submit" className="bg-blue-600 text-white px-3 font-semibold hover:bg-black duration500">Verify</button>
              </form>
            </div>
          </div>
        </div>
      )}
      {showModal && selectedMethod === "paypal" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
          <div className="bg-white p-6 shadow-lg w-[400px]">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold mb-4">Countinue With Paypal</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-lg font-bold mb-4"
              >
                <X />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[#444]">
                You will be redirected to PayPal to complete your purchase securely.
              </p>
              <p className="text-[#444]">
                After completing your payment, you will be brought back to our website to confirm your order.
              </p>
              <button
                type="button"

                onClick={() => {
                  setShowModal(false);
                }}
                className="flex items-center gap-2 bg-blue-500 text-white py-2 px-6 font-semibold w-max mx-auto hover:bg-black duration500"
              >
                <img src="https:www.paypalobjects.com/webstatic/icon/pp258.png" alt="PayPal" className="w-5 h-5" />
                Proceed to PayPal
              </button>
            </div>
            <div>
              <form action="" onSubmit={handlePaymentSubmit} className="flex gap-2 mt-4">
                <input type="text" className="border-1 border-gray-300 py-1 px-2 w-[80%] focus:outline-0" placeholder="Enter Your Transaction Number" />
                <button type="submit" className="bg-blue-600 text-white px-3 font-semibold hover:bg-black duration500">Verify</button>
              </form>
            </div>
          </div>
        </div>
      )}
      {showModal && selectedMethod === "cod" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
          <div className="bg-white p-6 shadow-lg w-[400px]">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold mb-4">Countinue With Cash on Delivery</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-lg font-bold mb-4"
              >
                <X />
              </button>
            </div>
            <div className="flex justify-center flex-col">
              <p className="text-[#444] mb-4">
                You can pay in cash when your order is delivered.
              </p>
              <button
                onClick={() => {
                  setShowModal(false);
                }}
                className="bg-blue-500 text-white py-2 px-6 font-semibold mx-auto hover:bg-black"
              >
                Confirm Order
              </button>
            </div>

          </div>
        </div>
      )}
      {showModal && selectedMethod === "bank" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
          <div className="bg-white p-6 shadow-lg w-[400px]">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold mb-4">Countinue With Back Transfer</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-lg font-bold mb-4"
              >
                <X />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[#444]">
                Please transfer the total amount to our bank account using the details below.
                Once the transfer is complete, please share the payment receipt with us.
              </p>
              <div className="text-sm text-[#444] leading-relaxed">
                <p><strong>Bank Name:</strong> Your Bank Name</p>
                <p><strong>Account Name:</strong> Your Company Name</p>
                <p><strong>Account Number:</strong> 1234567890</p>
                <p><strong>IFSC Code:</strong> ABCD0123456</p>
              </div>
              <p className="text-[#444]">
                Or scan the QR code below to pay directly:
              </p>
              <img
                src="YOUR_QR_CODE_URL"
                alt="Bank QR Code"
                className="w-40 h-40 border border-gray-300 rounded-md mx-auto"
              />
            </div>
            <div>
              <form action="" onSubmit={handlePaymentSubmit} className="flex gap-2 mt-4">
                <input type="text" className="border-1 border-gray-300 py-1 px-2 w-[80%] focus:outline-0" placeholder="Enter Your Transaction Number" />
                <button type="submit" className="bg-blue-600 text-white px-3 font-semibold hover:bg-black duration500">Verify</button>
              </form>
            </div>
          </div>
        </div>
      )}
      {showModal && selectedMethod === "upi" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
          <div className="bg-white p-6 shadow-lg w-[400px]">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold mb-4">Countinue With Paypal</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-lg font-bold mb-4"
              >
                <X />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[#444]">
                Please scan the UPI QR code below with your preferred UPI app.
              </p>
              <img
                src="YOUR_UPI_QR_CODE_URL"
                alt="UPI QR Code"
                className="w-40 h-40 border border-gray-300 mx-auto"
              />
              <p className="text-[#444]">
                Alternatively, you can send the payment to our UPI ID:
                <strong> yourname@upi</strong>
              </p>
              <p className="text-[#444]">
                Once the payment is done, please share the transaction ID with us to confirm your order.
              </p>
            </div>
            <div>
              <form action="" onSubmit={handlePaymentSubmit} className="flex gap-2 mt-4">
                <input type="text" className="border-1 border-gray-300 py-1 px-2 w-[80%] focus:outline-0" placeholder="Enter Your Transaction Number" />
                <button type="submit" className="bg-blue-600 text-white px-3 font-semibold hover:bg-black duration500">Verify</button>
              </form>
            </div>
          </div>
        </div>
      )}
      {showModal && selectedMethod && (
        Paymentok ? (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
            <div className="bg-white p-6 shadow-lg w-[400px]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold mb-4">Countinue With Paypal</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-lg font-bold mb-4"
                >
                  <X />
                </button>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-[#444] font-bold text-[1rem]">
                  Your order is pending verification
                </p>
                <p className="text-[#444]">
                  Once our team confirms your transaction ID And Check Payment Status , your order status will be updated automatically to <span className="font-semibold">Processing</span>.
                </p>
              </div>
            </div>
          </div>
        ) : "")}
    </main>
  );
};

export default CheckoutPage;