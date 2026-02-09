import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "./Icons.js";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { loginWithFacebook } from "../middleware/FacebookLoginAuth.js";
import { signUpWithGoogle } from "../middleware/GoogleLoginAuth.js";
import { loginWithEmail, registerWithEmail } from "../middleware/EmailAuth.js";
import toast from "react-hot-toast";

const SignUpForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignInPage = location.pathname === "/signin";
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [Name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const user = await registerWithEmail(Name, email, password);
      toast.success(`Registered as ${user.email}`)
      // alert(`Registered as ${user.email}`);
    } catch (err) {
      toast.error("Registration failed: " + err.message)
      // alert("Registration failed: " + err.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await loginWithEmail(email, password);
      toast.success(`Logged in as ${user.email}`)
      // alert(`Logged in as ${user.email}`);
    } catch (err) {
      toast.error("Login failed: " + err.message)
      // alert("Login failed: " + err.message);
    }
  };

  // const handleLogout = async () => {
  //   try {
  //     await logout();
  //     alert("Logged out");
  //   } catch (err) {
  //     alert("Logout failed: " + err.message);
  //   }
  // };
  return (
    <div className="relative bg-white rounded-xl shadow-xl flex flex-col-reverse md:flex-row items-center justify-between px-6 py-10 max-w-xl w-full">
      <div className="w-full max-w-md mx-auto space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-gray-950">
            {isSignInPage ? "Login to" : "Sign Up"}{" "}
            <span className="text-black">Shofy.</span>
          </h2>
          {isSignInPage ? (
            <p className="text-sm font-medium text-gray-600 mt-2">
              Don’t have an account?
              <Link to="/signup" className="text-blue-600 ml-2 hover:underline">
                Create a free account
              </Link>
            </p>
          ) : (
            <p className="text-sm font-medium text-gray-600 mt-2">
              Already have an account?
              <Link to="/signin" className="text-blue-600 ml-2 hover:underline">
                Sign In
              </Link>
            </p>
          )}
        </div>

        <div className="flex justify-center items-center gap-3 px-3 flex-col sm:flex-row">
          <button
            onClick={() => signUpWithGoogle(navigate)}
            className="border border-gray-300 hover:border-black  py-2 px-10 w-fit text-sm font-medium flex items-center text-nowrap justify-center gap-2 transition"
          >
            <img
              src="/Icon/google.svg"
              alt="Google"
              className="w-full h-full"
            />
            Sign in with google
          </button>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={loginWithFacebook}
              className="py-2 px-5 border border-gray-300  flex items-center justify-center w-fit hover:border-black"
            >
              <img
                src="/Icon/facebook.svg"
                alt="Facebook"
                className="w-5 h-6"
              />
            </button>

            <button className="py-2 px-5 border border-gray-300  flex items-center justify-center w-fit hover:border-black">
              <img src="/Icon/apple.svg" alt="Apple" className="w-5 h-6" />
            </button>
          </div>
        </div>

        <div className="flex items-center text-sm text-gray-400">
          <div className="flex-grow h-px bg-gray-200"></div>
          <span className="px-3">
            {isSignInPage ? "or Sign in with Email" : " or Sign up with Email"}
          </span>

          <div className="flex-grow h-px bg-gray-200"></div>
        </div>

        <form className="space-y-4" onSubmit={isSignInPage ? handleLogin : handleRegister}>
          <div
            className={`relative border border-gray-300 px-4 pt-4 pb-2 ${isSignInPage ? "hidden" : ""
              }`}
          >
            <label className="absolute -top-2 left-3 bg-white px-3 text-sm font-medium text-gray-700">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              onChange={(e) => setName(e.target.value)}
              value={Name}
              className="w-full text-sm focus:outline-none bg-transparent"
            />
          </div>

          <div className="relative border border-gray-300 px-4 pt-4 pb-2">
            <label className="absolute -top-2 left-3 bg-white px-3 text-sm font-medium text-gray-700">
              Your Email
            </label>
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-sm bg-transparent focus:outline-none"
            />
          </div>

          <div className="relative border border-gray-300 px-4 pt-4 pb-2">
            <label className="absolute -top-2 left-3 bg-white px-3 text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Min. 6 character"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="w-full text-sm pr-8 bg-transparent focus:outline-none"
            />
            <span
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm cursor-pointer"
            >
              {!showPassword ? (
                <FaRegEye size={19} />
              ) : (
                <FaRegEyeSlash size={21} />
              )}
            </span>
          </div>

          <div
            className={
              `flex flex-col sm:flex-row justify-between items-center px-1 ` +
              (!isSignInPage ? " hidden" : "")
            }
          >
            <div className="flex items-center gap-2 text-gray-600 text-nowrap">
              <input type="checkbox" className="inputtype" />
              <p>Remember me</p>
            </div>
            <div className="text-md text-blue-600 hover:underline text-nowrap">
              <Link to="/forgotpassword">Forgot Password?</Link>
            </div>
          </div>

          <button
            type="submit"
            // onClick={isSignInPage ? handleLogin : handleRegister}
            className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-blue-500 transition"
          >
            {isSignInPage ? "Login" : "Sign Up"}
          </button>
        </form>



      </div>
    </div>
  );
};

export default SignUpForm;
