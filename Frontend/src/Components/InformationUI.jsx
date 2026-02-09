import React from "react";
import { FaFacebookF, FaTwitter } from '../Components/Icons.js'

const InformationUI = () => {
  return (

    <>
      <div className="w-full xl:w-[69%] max-w-[900px] bg-white shadow-xl px-8 pb-8">
        <div className="bg-white">
          <h2 className="text-[1.5rem] font-bold mb-6">Personal Details</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center border px-6 py-5 border-gray-300">
                <img src="/Icon/User.svg" alt="" className="text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder="Shahnewaz Sakil"
                  className="w-full focus:outline-none"
                />
              </div>
              <div className="flex items-center border px-6 py-5 border-gray-300">
                <img src="/Icon/asset 83.svg" alt="" className="text-gray-500 mr-3" />
                <input
                  type="email"
                  placeholder="example@mail.com"
                  className="w-full focus:outline-none"
                />
              </div>
              <div className="flex items-center border px-6 py-5 border-gray-300">
                <FaFacebookF className="text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder="shahnewazname"
                  className="w-full focus:outline-none"
                />
              </div>
              <div className="flex items-center border px-6 py-5 border-gray-300">
                <FaTwitter className="text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder="shahnewazname"
                  className="w-full focus:outline-none"
                />
              </div>
              <div className="flex items-center border px-6 py-5 border-gray-300">
                <img src="/Icon/Mobile.svg" alt="" className="text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder="0123 456 7889"
                  className="w-full focus:outline-none"
                />
              </div>
              <div className="border px-6 py-5 border-gray-300">
                <select className="w-full bg-transparent focus:outline-none">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="flex items-center border px-6 py-5 border-gray-300 md:col-span-2">
                <img src="/Icon/asset 84.svg" alt="" className="text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder="3304 Randall Drive"
                  className="w-full focus:outline-none"
                />
              </div>
              <div className="border px-6 py-5 border-gray-300 md:col-span-2">
                <textarea
                  placeholder="Hi there, this is my bio..."
                  className="w-full h-28 resize-none focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="bg-gray-900 text-white px-6 py-3  hover:bg-gray-800"
              >
                Update Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default InformationUI;
