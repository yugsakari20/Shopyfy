import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { Pagination, EffectFade } from "swiper/modules";

const Datas = [
  {
    id: 1,
    description: "Tablet Collection 2023",
    title: "Galaxy Tab S6 Lite Android Tablet",
    mrp: 320,
    price: 288,
    image: "/Image/asset 34.webp",
  },
  {
    id: 2,
    description: "Tablet Collection 2023",
    title: "Galaxy Tab S6 Lite Android Tablet",
    mrp: 320,
    price: 288,
    image: "/Image/asset 35.webp",
  },
  {
    id: 3,
    description: "Tablet Collection 2023",
    title: "Galaxy Tab S6 Lite Android Tablet",
    mrp: 320,
    price: 288,
    image: "/Image/asset 36.webp",
  },
];

const VerticleSlider = () => {
  return (
    <section className="pt-14">
      <div className="container mx-auto px-14">
        <Swiper
          direction="vertical"
          effect="fade"
          fadeEffect={{ crossFade: true }}
          slidesPerView={1}
          speed={1200}
          pagination={{ clickable: true }}
          modules={[Pagination, EffectFade]}
          className="mySwiper h-[580px]"
        >
          {Datas.map((ele) => (
            <SwiperSlide key={ele.id}>
              <div className="relative flex items-center justify-center w-full rounded-lg bg-[#0084ff] p-10 text-white overflow-hidden">
                <div className="w-1/2 z-10">
                  <p className="uppercase text-[1.5rem] font-medium opacity-80 tracking-wide">
                    {ele.description}
                  </p>
                  <h2 className="text-[3.7rem] font-bold leading-tight mt-2">
                    {ele.title}
                  </h2>
                  <div className="flex flex-col items-start mt-4">
                    <span className="line-through text-[1.5rem] opacity-70">
                      ${ele.mrp}
                    </span>
                    <span className="text-[2.5rem] font-bold">
                      ${ele.price}
                    </span>
                  </div>
                  <button className="mt-6 bg-black hover:bg-gray-900 text-white text-sm font-medium px-8 py-3">
                    Shop now
                  </button>
                </div>

                <div className="relative w-1/2">
                  <div className="absolute -top-4 -left-6 text-white text-sm font-semibold px-4 py-3">
                    <img src="/Image/asset 33.webp" alt="Label" />
                  </div>
                  <div className="h-125 p-10">
                    <img
                      src={ele.image}
                      alt="Tablet"
                      className="w-auto h-full object-cover"
                    />
                  </div>
                </div>

                <span className="absolute text-[370px] w-full font-extrabold z-0 opacity-5 left-[1%] bottom-[-165px]">
                  TABLET
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default VerticleSlider;
