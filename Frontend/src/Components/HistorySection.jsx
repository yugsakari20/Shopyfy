import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HistorySection = ({ History }) => {
  const [selectedYear, setSelectedYear] = useState(History[0]?.year);

  const selectedItem = History.find((item) => item.year === selectedYear);
  console.log(typeof motion);

  return (
    <section className="bg-gray-100 w-full">
      <div className="container mx-auto px-4 py-8 md:pt-36 md:pb-20">
        {selectedItem && (
          <div className="flex justify-between flex-col-reverse xl:flex-row gap-10 items-center mb-16 max-w-[1400px] mx-auto">
            <div>
              <h3 className="text-[2.75rem] font-bold mb-4 w-full xl:max-w-[300px] leading-13">
                About our Online Store
              </h3>
              <p className="mb-3 text-[#55585B] max-w-[500px] font-medium">
                At our eCommerce site, we are passionate about providing our customers with the best possible shopping
                experience. From our extensive product selection to our exceptional customer service, we are committed
                to exceeding your expectations.
              </p>
              <p className="text-[#55585B] max-w-[500px] font-medium">
                So start browsing today and find the perfect products to suit your needs!
              </p>
              <p className="text-[6.25rem] text-gray-300 font-bold m-0 tracking-widest">
                {selectedItem.year}
              </p>
            </div>

            <div className="relative">
              <i className="absolute bottom-0 md:bottom-15 left-0 md:left-[-70px] bg-white px-5 py-4 font-medium text-[1rem] text-center md:text-start text-gray-800 shadow-md w-full md:max-w-[240px]">
                Welcome to our Shofy eCommerce Theme
              </i>
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedItem.year} 
                  src={selectedItem.image}
                  alt={`Year ${selectedItem.year}`}
                  className="mt-10 rounded-lg shadow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
            </div>
          </div>
        )}

        <hr className="border-t border-gray-300 mt-7 hidden md:block" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 items-center mb-16 max-w-[1400px] mx-auto md:gap-45">
          {History.map((ele, id) => (
            <div
              key={id}
              onClick={() => setSelectedYear(ele.year)}
              className={`cursor-pointer py-3 transition text-[#010F1C] text-center duration-300 ${
                selectedYear === ele.year ? "border-t-3 border-blue-600 mt-[-2px]" : "border-t-1 border-gray-300 md:border-none"
              }`}
            >
              <p className="text-[2rem] font-bold">{ele.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HistorySection;

