import React from "react";

const policies = [
  {
    id: 1,
    icon: "/Image/asset 8.webp",
    title: "Headphones",
    description: "3 Product",
  },
  {
    id: 2,
    icon: "/Image/asset 9.webp",
    title: "Mobile Tablets",
    description: "3 Product",
  },
  {
    id: 3,
    icon: "/Image/asset 10.webp",
    title: "CPU Heat Pipes",
    description: "2 Product",
  },
  {
    id: 4,
    icon: "/Image/asset 11.webp",
    title: "Smart Watch",
    description: "3 Product",
  },
  {
    id: 5,
    icon: "/Image/asset 12.webp",
    title: "Bluetooth",
    description: "2 Product",
  },
];

const extra = [
  {
    id: 1,
    icon: "/Icon/asset 71.svg",
    title: "Free Delivary",
    description: "Orders from all item",
  },
  {
    id: 2,
    icon: "/Icon/asset 72.svg",
    title: "Return & Refunf",
    description: "Maney back guarantee",
  },
  {
    id: 3,
    icon: "/Icon/asset 73.svg",
    title: "Member Discount",
    description: "One very order over $140.00",
  },
  {
    id: 4,
    icon: "/Icon/asset 74.svg",
    title: "Support 24/7",
    description: "Contact us 24 hours a day",
  },
];

const CompanyPolicy = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-10">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {policies.map((policy) => (
            <div
              key={policy.id}
              className="p-6 text-center transition duration-300"
            >
              <div className="bgskywhite size-45 mx-auto rounded-full flex justify-center items-center">
                <img
                  src={policy.icon}
                  alt={policy.title}
                  className="mx-auto size-25 object-contain"
                />
              </div>
              <div className="mt-3 flex flex-col gap-2">
                <h3 className="text-2xl font-semibold">{policy.title}</h3>
                <p className="text-md text-gray-600">{policy.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 px-10 max-w-[1500px] mx-auto mt-5">
          {extra.map((ele) => (
            <>
              <div
                key={ele.id}
                className="bg-[#f6f7f9] rounded-lg px-10 py-4 flex items-center gap-5"
              >
                <img
                  src={ele.icon}
                  alt={ele.title}
                  className="h-10 w-10 object-contain text-primary"
                />
                <div className="text-left">
                  <h4 className="text-sm md:text-base font-semibold text-gray-900">
                    {ele.title}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-600">
                    {ele.description}
                  </p>
                </div>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default CompanyPolicy;
