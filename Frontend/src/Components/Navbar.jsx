import { useState, useEffect, useRef } from "react";
import {
  CgMenuLeft,
  FaAngleDown,
  LuPhoneCall,
  FaChevronRight,
} from "./Icons.js";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Headphones",
    image: "/Image/asset 22.webp",
  },
  {
    name: "Mobile Tablets",
    image: "/Image/asset 25.webp",
  },
  {
    name: "CPU Heat Pipes",
    image: "/Image/asset 28.webp",
  },
  {
    name: "Smart Watch",
    image: "/Image/asset 19.webp",
  },
  {
    name: "Bluetooth",
    image: "/Image/asset 31.webp",
  },
];

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <>
      <div className="w-full border-y border-gray-300 hidden lg:block ">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex w-[65%]">

            <div className="relative w-full max-w-[320px]" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center justify-between w-full bg-blue-500 text-white font-semibold px-8 py-3"
              >
                <div className="flex items-center gap-5 whitespace-nowrap">
                  <CgMenuLeft size={25} className="text-white" />
                  All Categories
                </div>
                <span
                  className={`transition-transform duration500 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                >
                  <FaAngleDown size={20} />
                </span>
              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 w-full bg-white shadow-lg z-50">
                  <ul className="flex flex-col">
                    {categories.map((cat, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between px-4 hover:bg-gray-100 border-b cursor-pointer"
                      >
                        <Link
                          to='/product'
                          className="flex items-center gap-4 w-full"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-15 h-15 object-contain"
                          />
                          <span className="text-sm font-medium text-gray-800">
                            {cat.name}
                          </span>
                        </Link>
                        <FaChevronRight size={12} className="text-gray-400" />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <nav className="flex-1 flex items-center px-5">
              <ul className="flex space-x-6 font-medium text-black">
                <li className="relative group">
                  <Link
                    to="/"
                    className="flex items-center hover:text-blue-500"
                  >
                    Home
                    {/* <svg className="ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24">
                                            <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg> */}
                  </Link>
                </li>
                <li className="relative group">
                  <Link
                    to="/product"
                    className="flex items-center hover:text-blue-500"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/aboutus" className="hover:text-blue-500">
                    About Us
                  </Link>
                </li>
                <li className="relative group">
                  <Link
                    to="/blog"
                    className="flex items-center hover:text-blue-500"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-blue-500">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="flex items-center space-x-2 mr-7">
            <LuPhoneCall size={30} className="text-blue-500" />
            <div className="text-sm flex flex-col">
              <span className="text-gray-500">Hotline:</span>
              <span className="font-bold ml-1">+(402) 763 282 46</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
