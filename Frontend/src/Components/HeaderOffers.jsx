import { FaAngleDown } from "./Icons.js";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { auth } from "../firebase/firebase.js";

const handleLogout = () => {
  // Firebase sign out
  auth.signOut().then(() => {
    Cookies.remove("user");
  });
};


const HeaderOffers = () => {
  return (
    <>
      <header className="bg-[#010f1c]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center py-1">
            <div className="flex items-center gap-2">
              <svg
                width="22"
                height="19"
                viewBox="0 0 22 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.6364 1H1V12.8182H14.6364V1Z"
                  stroke="#ffb342"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M14.6364 5.54545H18.2727L21 8.27273V12.8182H14.6364V5.54545Z"
                  stroke="#ffb342"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M5.0909 17.3636C6.3461 17.3636 7.36363 16.3461 7.36363 15.0909C7.36363 13.8357 6.3461 12.8182 5.0909 12.8182C3.83571 12.8182 2.81818 13.8357 2.81818 15.0909C2.81818 16.3461 3.83571 17.3636 5.0909 17.3636Z"
                  stroke="#ffb342"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M16.9091 17.3636C18.1643 17.3636 19.1818 16.3461 19.1818 15.0909C19.1818 13.8357 18.1643 12.8182 16.9091 12.8182C15.6539 12.8182 14.6364 13.8357 14.6364 15.0909C14.6364 16.3461 15.6539 17.3636 16.9091 17.3636Z"
                  stroke="#ffb342"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <p className="text-white font-semibold text-sm text-[1rem]">
                FREE Express Shipping On Orders $570.00+
              </p>
            </div>

            <div className="flex items-center  md:mt-0 divide-x divide-gray-400/50 text-white text-sm">
              <div className="relative group px-3 py-1">
                <span
                  className="cursor-pointer flex items-center gap-2"
                  id="tp-header-lang-toggle"
                >
                  English <FaAngleDown size={20} />
                </span>
                <ul className="absolute hidden group-hover:block mt-2 bg-white border border-gray-200 rounded shadow z-10">
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      Spanish
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      Russian
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      Portuguese
                    </a>
                  </li>
                </ul>
              </div>

              <div className="relative group px-5 py-1">
                <span
                  className="cursor-pointer flex items-center gap-2"
                  id="tp-header-currency-toggle"
                >
                  USD <FaAngleDown size={20} />
                </span>
                <ul className="absolute hidden group-hover:block mt-2 bg-white border border-gray-200 rounded shadow z-10">
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      EUR
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      CHF
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      GBP
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      KWD
                    </a>
                  </li>
                </ul>
              </div>

              <div className="relative group px-5 py-1">
                <span
                  className="cursor-pointer flex items-center gap-2"
                  id="tp-header-setting-toggle"
                >
                  Setting <FaAngleDown size={20} />
                </span>
                <ul className="absolute hidden group-hover:block mt-1 bg-white border w-[100px] border-gray-200 rounded shadow z-10">
                  <li>
                    <Link
                      to="/myaccount"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/wishlist"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      Wishlist
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/cart"
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      Cart
                    </Link>
                  </li>
                  <li>
                    <a
                      href=""
                      onClick={handleLogout}
                      className="block px-4 py-2 text-black hover:bg-gray-100"
                    >
                      Logout
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default HeaderOffers;
