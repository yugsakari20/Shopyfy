import React, { useState } from "react";

const NotificationUI = () => {
  const [settings, setSettings] = useState({
    likesFollows: true,
    postReplies: true,
    newProduct: true,
  });

  const toggleSetting = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="w-full xl:w-[69%] max-w-[900px] bg-white shadow-xl px-8 pb-8">
      <h2 className="text-xl font-bold mb-4">My activity settings</h2>
      <p className="text-gray-500 text-sm mb-10">
        Stay up to date with notification on activity that involves you
        including mentions, messages, replies to your bids, new items, sale and
        administrative updates
      </p>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 gap-1">
          <button
            onClick={() => toggleSetting("likesFollows")}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
              settings.likesFollows ? "bg-blue-600" : "bg-gray-300"
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-300 ${
                settings.likesFollows ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span className="text-sm font-medium text-gray-700">
            Like & Follows Notifications
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 gap-1">
          <button
            onClick={() => toggleSetting("postReplies")}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
              settings.postReplies ? "bg-blue-600" : "bg-gray-300"
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-300 ${
                settings.postReplies ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span className="text-sm font-medium text-gray-700">
            Post, Comments & Replies Notifications
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 gap-1">
          <button
            onClick={() => toggleSetting("newProduct")}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
              settings.newProduct ? "bg-blue-600" : "bg-gray-300"
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-300 ${
                settings.newProduct ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span className="text-sm font-medium text-gray-700">
            New Product Notifications
          </span>
        </div>
      </div>
    </div>
  );
};

export default NotificationUI;
