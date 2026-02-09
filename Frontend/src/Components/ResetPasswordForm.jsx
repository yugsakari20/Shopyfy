import React from "react";
import { Link } from "react-router-dom";

const ResetPasswordForm = () => {
  return (
    <div className="relative bg-white rounded-xl shadow-xl flex flex-col-reverse md:flex-row items-center justify-between px-6 py-10 max-w-xl w-full">
      <div className="w-full">
        <h2 className="text-2xl text-center font-semibold text-gray-900 mb-2">Reset Password</h2>
        <p className="text-sm text-center text-gray-600 mb-6">
          Enter your email address to request password reset.
        </p>
        <form>
          <div className="mb-4 border border-gray-300 px-4 py-3 flex items-center relative">
            <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
              Your Email
            </span>

            <input
              id="email"
              type="email"
              placeholder="shofy@mail.com"
              list="emailSuggestions"
              className="w-full text-md bg-transparent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-blue-500 transition"
          >
            Send Mail
          </button>
          <p className="text-sm text-gray-600 mt-4 text-center">
            Remember Password?{" "}
            <Link to="/signin" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordForm;