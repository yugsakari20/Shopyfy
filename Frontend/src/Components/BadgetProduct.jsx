import React from 'react'
import ProductGrid from './ProductGrid';
import { Link } from "react-router-dom";
import { FaArrowRight } from './Icons.js'


const products = [
  {
    id: 1,
    title: "Headphones Wireless",
    category: "Headphones",
    image: "/Image/asset 22.webp",
    price: 103.2,
    mrp: 125.0,
    oldPrice: 120,
    rating: 4.5,
    reviews: 3,
  },
  {
    id: 2,
    title: "Gaming Headphone",
    category: "Headphones",
    image: "/Image/asset 23.webp",
    price: 123.5,
    mrp: 145.0,
    oldPrice: 140,
    rating: 4,
    reviews: 2,
  },
  {
    id: 3,
    title: "Headphone with Mic",
    category: "Headphones",
    image: "/Image/asset 24.webp",
    price: 110,
    mrp: 125.0,
    badge: "Out-of-Stock",
    rating: 3.5,
    reviews: 4,
  },
  {
    id: 4,
    title: "Galaxy Android Tablet",
    category: "Mobile Tablets",
    image: "/Image/asset 25.webp",
    price: 288,
    mrp: 325.0,
    oldPrice: 320,
    rating: 4.2,
    reviews: 2,
  },
  {
    id: 5,
    title: "iPhone 14 Pro",
    category: "Mobile Tablets",
    image: "/Image/asset 26.webp",
    price: 1019.15,
    mrp: 1199.0,
    rating: 4.5,
    reviews: 4
  },
  {
    id: 6,
    title: "Apple iPad Air",
    category: "Mobile Tablets",
    image: "/Image/asset 27.webp",
    price: 949.05,
    rating: 4.6,
    mrp: 999,
    reviews: 2
  },
];

const BadgetProduct = () => {
  return (
    <>
      <section className="pt-14">
        <div className="container mx-auto px-4">
           <div className="flex flex-col xl:flex-row justify-between gap-6 w-full max-w-[1400px] mx-auto">
            <div className="w-full xl:w-[30%] flex flex-col gap-4">
              <div className="flex flex-col gap-4 ">
                <div className="flex justify-between items-center border-3 border-pink-500 rounded-lg p-5 relative">
                  <div className="flex flex-col gap-3 pl-3">
                    <h3 className="text-[20px] font-semibold text-[#010F1C] leading-snug border-b-2 border-blue-500 pb-4">
                      Electronics <br /> Gadgets
                    </h3>
                    <ul className="text-gray-600 font-semibold space-y-1 text-sm list-disc list-inside">
                      <li>Micrscope</li>
                      <li>Remote Control</li>
                      <li>Monitor</li>
                      <li>Thermometer</li>
                      <li>Backpack</li>
                      <li>Headphones</li>
                    </ul>
                    <Link
                      to="/product"
                      className="flex items-center gap-2 text-md  font-medium text-gray-900 hover:text-blue-600 transition"
                    >
                      More Products
                      <FaArrowRight />
                    </Link>
                  </div>
                  <div className='absolute right-0 bottom-0'>
                    <img
                      src="/Image/gadget-girl.webp"
                      alt="Woman shopping"
                      className="w-47 h-auto object-contain"
                    />
                  </div>
                </div>
                <div className="relative rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-pink-500"></div>
                  <div className="relative z-10 flex justify-between items-center ">
                    <div className="flex flex-col gap-2 p-5">
                      <p className="text-white font-semibold text-[1rem]">Only $99.00</p>
                      <h4 className="text-white font-bold text-[1.7rem] leading-8">
                        Selected novelty <br /> Products
                      </h4>
                    </div>
                    <img
                      src="/Image/asset 56.webp"
                      alt="Headphones"
                      className="w-38 h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full xl:w-[70%] overflow-y-auto scrollbar-hide" style={{ maxHeight: "550px" }}>
              <ProductGrid products={products} cols={3} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default BadgetProduct
