import React from 'react';
import { FaArrowRight } from "./Icons.js";

const Banner = () => {
  return (
    <>
      <section className='py-10'>
        <div className="container max-w-[1400px] mx-auto px-4 xl:px-0">
          <div className='flex flex-col lg:flex-row justify-between'>
            <div className='relative aspect-[16/9] overflow-hidden max-h-[300px] lg:w-[66%] group'>
              <img src="/Image/asset 91.webp" alt="" className='w-full h-full object-cover object-right duration1000 group-hover:scale-110' />
              <div className='absolute top-0 bottom-0 flex flex-col justify-center m-auto px-8 py-6'>
                  <span className="text-[14px] text-gray-600 block">Sale 20% off all store</span>
                  <h3 className="text-[22px] lg:text-[28px] font-bold text-gray-900 leading-snug">
                    Smartphone <br /> BLU G91 Pro 2022
                  </h3>
                  <a href="/shop" className="text-sm font-semibold text-black inline-flex items-center gap-1 group">
                    Shop Now
                    <FaArrowRight className="group-hover:translate-x-1 duration-200" />
                  </a>
              </div>
            </div>
            <div className='relative aspect-[16/9] overflow-hidden max-h-[300px] mt-10 lg:mt-0 lg:w-[33%] group'>
              <img src="/Image/asset 92.webp" alt="" className='w-full h-full object-cover max-h-[300px] duration1000 group-hover:scale-110' />
              <div className='px-8 py-6 absolute top-0 bottom-0 m-auto flex flex-col justify-center'>
                  <h3 className="text-[20px] lg:text-[24px] font-bold leading-snug">
                    HyperX Cloud II <br /> Wireless
                  </h3>
                  <p className="text-sm">Sale 35% off</p>
                  <a href="/shop" className="text-sm font-semibold inline-flex items-center gap-1 group">
                    Shop Now
                    <FaArrowRight className="group-hover:translate-x-1 duration-200" />
                  </a>             
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;


// const Banner = () => {
//   return (
//     <section className="py-6">
//       <div className="max-w-[1400px] mx-auto px-4 xl:px-0">
//         <div className="flex flex-row flex-wrap gap-6">
//           {/* Left Banner */}
//           <div className="w-full sm:w-[65%] overflow-hidden relative rounded-lg group">
//             <div className="aspect-[16/9] w-full">
//               <img
//                 src="/Image/asset 91.webp"
//                 alt=""
//                 className="w-full h-full object-cover transition-transform duration-[1000ms] group-hover:scale-110"
//               />
//             </div>
//             <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-6 md:px-10">
//               <span className="text-[14px] text-gray-600">Sale 20% off all store</span>
//               <h3 className="text-[20px] sm:text-[24px] font-bold text-gray-900 leading-snug mt-1">
//                 Smartphone <br /> BLU G91 Pro 2022
//               </h3>
//               <a href="/shop" className="text-sm font-semibold text-black inline-flex items-center gap-1 mt-3 group">
//                 Shop Now
//                 <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
//               </a>
//             </div>
//           </div>

//           {/* Right Banner */}
//           <div className="w-full sm:w-[35%] overflow-hidden relative rounded-lg group">
//             <div className="aspect-[16/9] w-full">
//               <img
//                 src="/Image/asset 92.webp"
//                 alt=""
//                 className="w-full h-full object-cover transition-transform duration-[1000ms] group-hover:scale-110"
//               />
//             </div>
//             <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-6 md:px-10">
//               <h3 className="text-[18px] sm:text-[22px] font-bold leading-snug">
//                 HyperX Cloud II <br /> Wireless
//               </h3>
//               <p className="text-sm mt-1">Sale 35% off</p>
//               <a href="/shop" className="text-sm font-semibold inline-flex items-center gap-1 mt-3 group">
//                 Shop Now
//                 <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
//               </a>
//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

