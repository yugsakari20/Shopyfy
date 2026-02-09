import React from "react";
import { FaFileInvoice, FaTruck } from "react-icons/fa";

const AddressUI = () => {
  return (
    <>
      <div className="w-full xl:w-[69%] max-w-[900px] bg-white shadow-xl px-8 pb-8">
        <div className="bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Billing Address */}
            <div className="flex items-center sm:items-start flex-col justify-center sm:justify-start sm:flex-row gap-2 mb-4">
              <div>
                <img
                  src="../../public/Icon/BillingAddress.svg"
                  alt=""
                  className="mr-2"
                />
              </div>
              <ul className="text-sm space-y-3 pt-5">
                <h3 className="text-xl font-bold">Billing Address</h3>
                <li>
                  <span className="font-semibold">Street:</span>{" "}
                  <span className="text-gray-700">3576 Glen Street</span>
                </li>
                <li>
                  <span className="font-semibold">City:</span>{" "}
                  <span className="text-gray-700">Summer Shade</span>
                </li>
                <li>
                  <span className="font-semibold">State/province/area:</span>{" "}
                  <span className="text-gray-700">Kentucky</span>
                </li>
                <li>
                  <span className="font-semibold">Phone number:</span>{" "}
                  <span className="text-gray-700">270-428-8378</span>
                </li>
                <li>
                  <span className="font-semibold">Zip code:</span>{" "}
                  <span className="text-gray-700">42166</span>
                </li>
                <li>
                  <span className="font-semibold">Country calling code:</span>{" "}
                  <span className="text-gray-700">+1</span>
                </li>
                <li>
                  <span className="font-semibold">Country:</span>{" "}
                  <span className="text-gray-700">United States</span>
                </li>
              </ul>
            </div>

            {/* Shipping Address */}
            <div className="flex items-center sm:items-start flex-col sm:flex-row justify-center sm:justify-start gap-2 mb-4">
              <div >
                <img
                  src="../../public/Icon/ShippingAddress.svg"
                  alt=""
                  className="mr-2"
                />
              </div>
              <ul className="text-sm space-y-3 pt-5">
                <h3 className="text-xl font-bold">Shipping Address</h3>
                <li className="">
                  <span className="font-semibold">Street:</span>{" "}
                  <span className="text-gray-700">3133 Lewis Street</span>
                </li>
                <li>
                  <span className="font-semibold">City:</span>{" "}
                  <span className="text-gray-700">Naperville</span>
                </li>
                <li>
                  <span className="font-semibold">State/province/area:</span>{" "}
                  <span className="text-gray-700">Illinois</span>
                </li>
                <li>
                  <span className="font-semibold">Phone number:</span>{" "}
                  <span className="text-gray-700">630-857-9127</span>
                </li>
                <li>
                  <span className="font-semibold">Zip code:</span>{" "}
                  <span className="text-gray-700">60563</span>
                </li>
                <li>
                  <span className="font-semibold">Country calling code:</span>{" "}
                  <span className="text-gray-700">+1</span>
                </li>
                <li>
                  <span className="font-semibold">Country:</span>{" "}
                  <span className="text-gray-700">United States</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddressUI;
