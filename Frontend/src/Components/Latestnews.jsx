import React from "react";
import { FaArrowRight, FaInstagram } from "./Icons.js";
import { Tag } from "lucide-react";

const newsData = [
  {
    date: "14 January, 2023",
    title: "The Modern Art Clay Ceramics.",
    category: "Tablet,News",
    desc: "The world is an amazing place providing an incredible assortment of interesting locations across.",
    img: "/Image/blog-1.webp",
  },
  {
    date: "18 February, 2023",
    title: "How clothes are linked to climate",
    category: "Tablet,News",
    desc: "The world is an amazing place providing an incredible assortment of interesting locations across.",
    img: "/Image/blog-2.webp",
  },
  {
    date: "20 January, 2023",
    title: "The Sound Of Fashion: Malcolm",
    category: "Tablet,News",
    desc: "The world is an amazing place providing an incredible assortment of interesting locations across.",
    img: "/Image/blog-3.webp",
  },
];

const ImageData = [
  { Image: "../../public/Image/asset 43.webp" },
  { Image: "../../public/Image/asset 44.webp" },
  { Image: "../../public/Image/asset 45.webp" },
  { Image: "../../public/Image/asset 46.webp" },
  { Image: "../../public/Image/asset 47.webp" },
];

const NewsCard = ({ item }) => {
  return (
    <div className="bg-white  overflow-hidden shadow-sm hover:shadow-md transition-all">
      <div className="relative">
        <div className="overflow-hidden">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-64 object-cover duration500 hover:scale-120"
          />
        </div>
        <div className="absolute top-0 left-0 bg-blue-900 text-white text-sm px-6 py-2 font-medium">
          {item.date}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-500 cursor-pointer">
          {item.title}
        </h3>
        <p className="text-blue-500 mb-2 flex gap-3">
          <Tag />
          <span className="text-gray-500 font-semibold text-md">
            {item.category}
          </span>
        </p>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">
          {item.desc}
        </p>
        <button className="flex items-center gap-2 border border-gray-300 px-5 py-2 text-gray-800 text-sm font-medium rounded-sm duration500 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all">
          Read More <FaArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

const Latestnews = () => {
  return (
    <>
      <div>
        <section className="pt-14">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 w-full max-w-[1400px] mx-auto">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 relative">
                <p className="text-nowrap text-[2.25rem] mb-3 z-1">
                  Latest news & articles
                </p>
                <img
                  src="/Icon/asset 75.svg"
                  alt=""
                  className="absolute top-[50%] left-[4%] z-0"
                />
              </h3>
              <hr className="w-1/3 border-t border-gray-300 hidden md:block" />
              <div>
                <button className="bg-blue-500 text-white px-4 py-2 font-semibold flex items-center gap-2 rounded-sm hover:bg-black duration500">
                  View All Blog
                  <FaArrowRight />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {newsData.map((item, index) => (
                <NewsCard key={index} item={item} />
              ))}
            </div>

            <div className="my-14 grid grid-cols-5 gap-5">
              {ImageData.map((item) => (
                <div className="relative group overflow-hidden">
                  <img
                    src={item.Image}
                    alt=""
                    className="w-full h-auto object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 rounded-lg group-hover:opacity-100 transition-all duration500 z-10"></div>
                  <div className="absolute inset-0 flex justify-center items-center gap-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration1000">
                    <div className="text-center p-3 hover:font-semibold transition-all duration500 cursor-pointer scale-0 group-hover:scale-100">
                      <FaInstagram className="text-white text-5xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Latestnews;
