import React, { useState } from 'react';

const ProductTabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState('New');

  return (
    <div className="flex gap-6 text-[1.25rem] font-medium items-center">
      {tabs?.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`relative text-gray-400 text-nowrap hover:text-gray-800 ${
            activeTab === tab ? 'text-gray-800' : ''
          }`}
        >
          {tab}
          {activeTab === tab && (
            <img
              src="/Icon/asset 76.svg"
              alt=""
              className="absolute -bottom-2 left-1/2 -translate-x-1/2"
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default ProductTabs;
