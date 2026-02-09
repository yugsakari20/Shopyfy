import React, { useState } from "react";
import {
  FaUserPen,
  FaCircleInfo,
  FaLocationDot,
  FaClipboardList,
  FaBell,
  FaLock,
} from "../Components/Icons.js";
import ProfileUI from "../Components/ProfileUI.jsx";
import InformationUI from "../Components/InformationUI.jsx";
import AddressUI from "../Components/AddressUI.jsx";
import MyOrderUi from "../Components/MyOrderUi.jsx";
import ChangePasswordUI from "../Components/ChangePasswordUI.jsx";
import NotificationUI from "../Components/NotificationUI.jsx";

const tabs = [
  { label: "Profile", icon: <FaUserPen /> },
  { label: "Information", icon: <FaCircleInfo /> },
  { label: "Address", icon: <FaLocationDot /> },
  { label: "My Orders", icon: <FaClipboardList /> },
  { label: "Notification", icon: <FaBell /> },
  { label: "Change Password", icon: <FaLock /> },
];

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("Profile");
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col items-center  bg-white relative py-25 xl:py-50 w-full max-w-[1700px] mx-auto">
        <div className="items-center justify-center mb-8 md:mb-0 md:absolute left-[-100px] top-[30%] hidden xl:flex">
          <img
            src="/Image/shape-1.webp"
            alt="Illustration"
            className="max-w-xs md:max-w-sm"
          />
        </div>
        <div className="items-center justify-center mb-8 md:mb-0 md:absolute left-[-50px] top-[44%] hidden xl:flex">
          <img
            src="/Image/shape-2.webp"
            alt="Illustration"
            className="max-w-xs md:max-w-sm"
          />
        </div>

        <div className="flex gap-5 w-full flex-col xl:flex-row px-10 z-1">
          <div className="w-full xl:w-[376px] h-[325px] bg-white shadow-md overflow-hidden">
            <nav>
              <ul className="flex flex-col w-full h-full">
                {tabs.map((tab, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => setActiveTab(tab.label)}
                      className={`flex items-center gap-3 w-full px-5 py-4 text-sm font-medium transition-all duration-150 text-left ${
                        activeTab === tab.label
                          ? "bg-[#f1f7ff] text-blue-600"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span
                        className={`text-base ${
                          activeTab === tab.label
                            ? "text-blue-600"
                            : "text-gray-500"
                        }`}
                      >
                        {tab.icon}
                      </span>
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {activeTab === "Profile" && <ProfileUI />}
          {activeTab === "Information" && <InformationUI />}
          {activeTab === "Address" && <AddressUI />}
          {activeTab === "My Orders" && <MyOrderUi />}
          {activeTab === "Notification" && <NotificationUI />}
          {activeTab === "Change Password" && <ChangePasswordUI />}
        </div>

        <div className="items-center justify-center mb-8 md:mb-0 md:absolute right-15 top-[50%] hidden xl:flex">
          <img
            src="/Image/laptop.webp"
            alt="Illustration"
            className="max-w-xs md:max-w-sm"
          />
        </div>
        <div className="items-center justify-center mb-8 md:mb-0 md:absolute right-[-80px] bottom-[32%] hidden xl:flex">
          <img
            src="/Image/man.webp"
            alt="Illustration"
            className="max-w-xs md:max-w-sm"
          />
        </div>

        <div className="items-center justify-center mb-8 md:mb-0 md:absolute right-[-110px] bottom-[45%] hidden xl:flex">
          <img
            src="/Image/shape-3.webp"
            alt="Illustration"
            className="max-w-xs md:max-w-sm"
          />
        </div>
        <div className="items-center justify-center mb-8 md:mb-0 md:absolute right-27 top-[28%] hidden xl:flex">
          <img
            src="/Image/shape-4.webp"
            alt="Illustration"
            className="max-w-xs md:max-w-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
