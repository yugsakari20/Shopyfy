import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "./Icons.js";

const ChangePasswordUI = () => {
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="w-full xl:w-[69%] max-w-[900px] bg-white shadow-xl p-8">
      <form className="flex flex-col justify-between h-[260px]">

        <div className="border w-full border-gray-300 p-4 flex items-center relative">
          <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
            Old Password
          </span>
          <input
            type={showOld ? "text" : "password"}
            className="w-full text-md bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowOld(!showOld)}
            className="absolute right-4 text-gray-600"
          >
            {showOld ? <FaRegEyeSlash /> : <FaRegEye />}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
           <div className="border w-full sm:w-[50%] border-gray-300 p-4 flex items-center relative">
            <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
              New Password
            </span>
            <input
              type={showNew ? "text" : "password"}
              className="w-full text-md bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-4 text-gray-600"
            >
              {showNew ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>


           <div className="border w-full sm:w-[50%] border-gray-300 p-4 flex items-center relative">
            <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
              Confirm Password
            </span>
            <input
              type={showConfirm ? "text" : "password"}
              className="w-full text-md bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-4 text-gray-600"
            >
              {showConfirm ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>
        </div>

        <div>
          <button
            type="submit"
            className="bg-[#031B2E] text-white px-8 py-3 border-1 font-semibold hover:bg-white hover:border-gray-800 hover:text-black transition"
          >
            Update
          </button>
        </div>

      </form>
    </div>
  );
};

export default ChangePasswordUI;
