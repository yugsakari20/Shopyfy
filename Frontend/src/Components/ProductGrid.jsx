import React from "react";
import { FaStar, FaRegStar, FaStarHalfAlt, FaRegEye } from './Icons.js';

const ProductGrid = ({ products , cols }) => {

  const gridColsClass = {
  1: 'grid-cols-1 sm:grid-cols-1 md:grid-cols-1 xl:grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5',
  6: 'grid-cols-1 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6',
}[cols] || 'grid-cols-1';

  return (
    <section className="pb-14">
      <div className="max-w-[1400px] mx-auto">
        <div className={`grid ${gridColsClass} gap-6`}>
          {products.map((product, index) => (
            <div
              key={product.id || index}
              className="group bg-white border border-gray-300 rounded-lg  text-left transition-transform duration-300 cursor-pointer relative"
            >

              <div className="relative h-[350px] w-[300px] py-4 px-5 border-b border-gray-300 w-full mb-3 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-all duration1000 group-hover:scale-120"
                />
              </div>
              <div className="py-4 px-5">
                <p className="font-semibold px-2 text-[#333333] line-clamp-2">{product.title}</p>
                <p className="px-2 text-yellow-500 flex gap-1 mt-2 items-center">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const ratingValue = product.rating;

                    if (i + 1 <= Math.floor(ratingValue)) {
                      return <FaStar key={i} />;
                    } else if (i + 0.5 <= ratingValue) {
                      return <FaStarHalfAlt key={i} />;
                    } else {
                      return <FaRegStar key={i} className="text-gray-300" />;
                    }
                  })}
                  <span className="text-gray-600 font-medium ml-3">({product.reviews}Reviews)</span>
                </p>

                <p className="px-2 font-bold mt-2 flex gap-3">
                  {product.mrp ? <del className="text-[#777777]">${product.mrp}</del> : ''}

                  <span className="text-[#146cda]">${product.price}</span>
                </p>

              </div>

              <div className="flex flex-col w-fit h-fit absolute bottom-[32%] duration1000 right-0 group-hover:right-[10%] opacity-0 group-hover:opacity-100 transition-all">
                <div className="relative group/icon">
                  <div className="p-2 bg-blue-500">
                    <a href="">
                      <img src="/Icon/Cart.svg" alt="" className="size-6" />
                    </a>
                  </div>
                  <span className="absolute right-[110%] top-1/2 -translate-y-1/2 bg-black text-white text-sm font-medium px-3 py-2 rounded opacity-0 group-hover/icon:opacity-100 transition-all duration-300 whitespace-nowrap z-10">
                    Add to Cart
                  </span>
                </div>

                <div className="relative group/icon">
                  <div className="p-2 bg-white text-gray-700 hover:bg-blue-500 hover:text-white">
                    <a href="">
                      <FaRegEye size={24} />
                    </a>
                  </div>
                  <span className="absolute right-[110%] top-1/2 -translate-y-1/2 bg-black text-white text-sm font-medium px-3 py-2 rounded opacity-0 group-hover/icon:opacity-100 transition-all duration-300 whitespace-nowrap z-10">
                    Quick View
                  </span>
                </div>

                <div className="relative group/icon">
                  <div className="p-2 bg-blue-500">
                    <a href="">
                      <img src="/Icon/Heart.svg" alt="" className="size-6" />
                    </a>
                  </div>
                  <span className="absolute right-[110%] top-1/2 -translate-y-1/2 bg-black text-white text-sm font-medium px-3 py-2 rounded opacity-0 group-hover/icon:opacity-100 transition-all duration-300 whitespace-nowrap z-10">
                    Wishlist
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
