import React, { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade, Scrollbar } from "swiper/modules";
import { FaAngleLeft, FaAngleRight , FaArrowRight } from "./Icons.js";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "swiper/css/scrollbar";

const BannerSlider = () => {
  const [isClient, setIsClient] = useState(false);
  const swiperRef = useRef(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const sliderData = [
    {
      id: 1,
      price: "$274.00",
      title: "The best tablet Collection 2023",
      offer: "-35%",
      image: "/Image/asset 19.webp",
      bgClass: "bg-green-800",
    },
    {
      id: 2,
      price: "$999.00",
      title: "The best note book collection 2023",
      offer: "-10%",
      image: "/Image/asset 20.webp",
      bgClass: "bg-green-800",
    },
    {
      id: 3,
      price: "$999.00",
      title: "The best note book collection 2023",
      offer: "-10%",
      image: "/Image/asset 21.webp",
      bgClass: "bg-[#115061]",
    },
  ];

  const handleSlideChange = (swiper) => {

    const allContents = document.querySelectorAll('.tp-slider-content');
    allContents.forEach(content => {
      content.style.opacity = '0';
      content.style.transform = 'translateY(20px)';
    });


    const activeSlide = swiper.slides[swiper.activeIndex];
    const content = activeSlide.querySelector('.tp-slider-content');
    if (content) {
      setTimeout(() => {
        content.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
      }, 300);
    }

    const image = activeSlide.querySelector('.tp-slider-thumb img');
    if (image) {
      image.style.transform = 'scale(0.9)';
      setTimeout(() => {
        image.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        image.style.transform = 'scale(1)';
      }, 300);
    }
  };

  const handleSlideChangeTransitionStart = () => {
    const activeSlide = swiperRef.current?.slides[swiperRef.current?.activeIndex];
    if (activeSlide) {
      const content = activeSlide.querySelector('.tp-slider-content');
      if (content) {
        content.style.transition = 'all 0.3s ease-out';
        content.style.opacity = '0';
        content.style.transform = 'translateY(-20px)';
      }
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <section className="relative z-10">
      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination, Autoplay, EffectFade, Scrollbar]}
        effect="fade"
        fadeEffect={{
          crossFade: true
        }}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: ".tp-slider-dot",
          bulletClass: "swiper-pagination-bullet",
          bulletActiveClass: "swiper-pagination-bullet-active",
        }}
        navigation={{
          nextEl: ".tp-slider-button-next",
          prevEl: ".tp-slider-button-prev",
        }}
        scrollbar={{
          el: '.swiper-scrollbar',
          draggable: true,
          dragSize: 50,
        }}
        speed={1000}
        className="tp-slider-active relative"
        onSlideChange={handleSlideChange}
        onSlideChangeTransitionStart={handleSlideChangeTransitionStart}
        onInit={(swiper) => {
          setTimeout(() => {
            const firstSlide = swiper.slides[0];
            const content = firstSlide.querySelector('.tp-slider-content');
            if (content) {
              content.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
              content.style.opacity = '1';
              content.style.transform = 'translateY(0)';
            }
          }, 100);
        }}
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`tp-slider-item h-full max-h-[100vh] flex items-center ${slide.bgClass} relative overflow-hidden`}
            >
              <div className="container mx-auto px-4 py-40">
                <div className="row flex items-center justify-around">
                  <div className="col-xl-5 col-lg-6 col-md-6 max-w-[50%]">
                    <div className="tp-slider-content relative z-10 text-white opacity-0 transform translate-y-5">
                      <span className="text-lg font-medium mb-4 block animate-fade-in">
                        Starting at{" "}
                        <b className="text-yellow-400">{slide.price}</b>
                      </span>
                      <h3 className="tp-slider-title text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in-delay">
                        {slide.title}
                      </h3>
                      <p className="text-lg mb-8 animate-fade-in-delay-2 flex ">
                        Exclusive offer
                        <span className="flex flex-col items-center text-yellow-400 font-bold">
                          {slide.offer}
                          <svg
                            width="94"
                            height="20"
                            viewBox="0 0 94 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="ml-2"
                          >
                            <path
                              d="M74.8576 4.63367L78.6048 5.11367C80.9097 5.35155 82.8309 5.75148 84.4483 5.97993L86.6581 6.31091L88.4262 6.63948C89.4684 6.81761 90.2699 6.9312 90.8805 6.99186C93.3213 7.24888 92.7011 6.63674 92.8183 6.12534C92.9355 5.61394 93.7175 5.37081 91.3267 4.45886C90.73 4.24001 89.9345 3.97481 88.8826 3.65818L87.1034 3.12577L84.8643 2.63282C83.236 2.28025 81.2402 1.82307 78.8684 1.52138L75.0177 0.981633C73.6188 0.823014 72.1417 0.730003 70.5389 0.582533C63.0297 0.0282543 55.4847 0.193022 48.0068 1.07459C39.9065 2.04304 31.9328 3.87384 24.2213 6.53586C18.0824 8.61764 12.1674 11.3089 6.56479 14.5692C4.88189 15.5255 3.25403 16.5756 1.68892 17.7145C0.568976 18.5077 -0.00964231 18.9932 0.0547097 19.0858C0.388606 19.6584 10.6194 13.1924 25.151 8.99361C32.789 6.72748 40.6283 5.20536 48.5593 4.44848C55.8569 3.76455 63.1992 3.69678 70.5082 4.24591L74.8223 4.62335"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </span>
                        off this week
                      </p>
                      <div className="tp-slider-btn animate-fade-in-delay-3">
                        <a
                          href="/shop"
                          className="tp-btn tp-btn-2 tp-btn-white inline-flex items-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform"
                        >
                          Shop Now
                          <FaArrowRight size={20} className="ml-2" />
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-7 col-lg-6 col-md-6">
                    <div className="tp-slider-thumb text-right">
                      <img
                        src={slide.image}
                        alt="slider-img"
                        className="max-w-full h-auto transform transition-transform ease-out  duration-[3000ms]"
                      />
                    </div>
                  </div>
                  <div>
                    <img src="/Image/asset 18.webp" alt="" className="size-12 absolute top-[40%] left-[10%]" style={{ zIndex: 200 }}/>
                    <img src="/Image/asset 15.webp" alt="" className="absolute top-0 right-0" style={{ zIndex: 200 }}/>
                    <img src="/Image/asset 16.webp" alt="" className="size-12 absolute bottom-[20%] right-[33%]" style={{ zIndex: 20 }}/>
                    <img src="/Image/asset 17.webp" alt="" className="size-20 absolute top-[18%] right-[40%]" style={{ zIndex: 200 }}/>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}


      <div className="tp-slider-arrow tp-swiper-arrow hidden lg:block absolute top-1/2 transform -translate-y-1/2 w-full z-20">
        <button
          type="button"
          className="tp-slider-button-prev absolute left-8 bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
        >
          <FaAngleLeft />
        </button>
        <button
          type="button"
          className="tp-slider-button-next absolute right-8 bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
        >
          <FaAngleRight />
        </button>
      </div>
      </Swiper>


      {/* <div className="tp-slider-dot tp-swiper-dot absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        <span className="swiper-pagination-bullet w-3 h-3 bg-white/50 rounded-full cursor-pointer transition-all duration-300 hover:bg-white hover:scale-125"></span>
        <span className="swiper-pagination-bullet w-3 h-3 bg-white/50 rounded-full cursor-pointer transition-all duration-300 hover:bg-white hover:scale-125"></span>
        <span className="swiper-pagination-bullet w-3 h-3 bg-white/50 rounded-full cursor-pointer transition-all duration-300 hover:bg-white hover:scale-125"></span>
      </div> */}

      {/* <div className="swiper-scrollbar w-full absolute bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-20">
        <div className="swiper-scrollbar-drag bg-white/60 w-full rounded-full h-full transition-all duration-300"></div>
      </div> */}
    </section>
  );
};

export default BannerSlider;
