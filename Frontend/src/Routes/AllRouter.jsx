import { Routes, Route } from "react-router-dom";
import IndexPage from "../Pages/IndexPage";
import ErrorPage from "../Pages/ErrorPage";
import ForgotPassword from "../Pages/ForgotPassword";
import SignUpPage from "../Pages/SignUpPage";
import AboutPage from "../Pages/AboutPage";
import ContactPage from "../Pages/ContactPage";
import CartPage from "../Pages/CartPage";
import WishlistPage from "../Pages/WishlistPage";
import CheckoutPage from "../Pages/CheckoutPage";
import ProfilePage from "../Pages/ProfilePage";
import BlogPage from "../Pages/BlogPage";
import ProductPage from "../Pages/ProductPage";

const AllRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />
      <Route path="*" element={<ErrorPage />} />
      <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/signin" element={<SignUpPage />} />
      <Route path="/aboutus" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/myaccount" element={<ProfilePage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/product" element={<ProductPage />} />
    </Routes>
  );
};

export default AllRouter;
