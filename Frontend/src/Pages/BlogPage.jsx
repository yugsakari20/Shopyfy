import React, { useState } from "react";
import { GoDotFill, GoClock } from "../Components/Icons.js";
import { LayoutGrid, Menu } from "lucide-react";

const PostArray = [
  {
    date: "14 January, 2023",
    title: "The Modern Art Clay Ceramics.",
    img: "/Image/blog/blog-1.webp",
    link: "/blog-details/1",
  },
  {
    date: "18 February, 2023",
    title: "How clothes are linked to climate",
    img: "/Image/blog/blog-2.webp",
    link: "/blog-details/2",
  },
  {
    date: "20 January, 2023",
    title: "The Sound Of Fashion: Malcolm",
    img: "/Image/blog/blog-3.webp",
    link: "/blog-details/3",
  },
];

const blogPosts = [
  {
    date: "January 9, 2022",
    comments: 2,
    title: "Hiring the Right Sales Team at the Right Time",
    image: "/Image/blog/blog-grid-1.webp",
  },
  {
    date: "February 10, 2022",
    comments: 1,
    title: "Fully Embrace the Return of 90s Fashion",
    image: "/Image/blog/blog-grid-2.webp",
  },
  {
    date: "March 15, 2022",
    comments: 0,
    title: "Exploring the English Countryside",
    image: "/Image/blog/blog-grid-3.webp",
  },
  {
    date: "April 7, 2022",
    comments: 3,
    title: "Here’s the First Valentino’s New Makeup Collection",
    image: "/Image/blog/blog-grid-4.webp",
  },
  {
    date: "May 2, 2022",
    comments: 4,
    title: "Follow Your Own Design Process, Whatever Gets You Going",
    image: "/Image/blog/blog-grid-5.webp",
  },
  {
    date: "August 6, 2022",
    comments: 0,
    title: "Freelancer Days 2022, What’s New?",
    image: "/Image/blog/blog-grid-6.webp",
  },
];

const BlogPage = () => {
  const [gridLayout, setGridLayout] = useState("grid-cols-2");
  return (
    <>
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="w-full md:w-2/3">
            <p className="text-sm text-blue-600 font-medium mb-2">
              Blog Standard
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-snug max-w-[500px]">
              Insight and advice From our Expert team.
            </h1>
          </div>
        </div>
      </section>
      <main className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-3  w-full gap-10">
          <div className="col-span-2">
            <div>
              <div>
                <div className="flex items-center justify-between border border-gray-200 px-6 py-4 mb-10">
                  <p className="text-sm text-gray-600 pl-2">
                    Showing{" "}
                    <span className="font-medium text-gray-900">1–6</span> of{" "}
                    <span className="font-medium text-gray-900">8</span> results
                  </p>

                  <div className="flex items-center gap-4">
                    <button
                      className={`transition-colors ${
                        gridLayout === "grid-cols-2"
                          ? "text-blue-600"
                          : "text-gray-400 hover:text-gray-700"
                      }`}
                      onClick={() => setGridLayout("grid-cols-2")}
                    >
                      <LayoutGrid />
                    </button>

                    <button
                      className={`transition-colors ${
                        gridLayout === "grid-cols-1"
                          ? "text-blue-600"
                          : "text-gray-400 hover:text-gray-700"
                      }`}
                      onClick={() => setGridLayout("grid-cols-1")}
                    >
                      <Menu />
                    </button>
                  </div>
                </div>
              </div>
              <div>
                <div className="mx-auto py-10">
                 <div className={`grid grid-cols-1 sm:grid-cols-1 md:${gridLayout} gap-8 px-4`}>
                    {blogPosts.map((post, index) => (
                      <div
                        key={index}
                        className={`border border-gray-300 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex ${
                          gridLayout === "grid-cols-1" ? "flex-row" : "flex-col"
                        }`}
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          className={` h-52 object-cover ${
                            gridLayout === "grid-cols-1"
                              ? "max-w-[80%]"
                              : "w-full"
                          }`}
                        />
                        <div className="px-5 py-8">
                          <div className="text-sm text-gray-500 mb-2 flex items-center gap-2">
                            <GoClock />
                            <span>
                              {post.date} &nbsp; | &nbsp;
                              <span>Comments ({post.comments})</span>
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition">
                            {post.title}
                          </h3>
                          <p className="text-gray-500 text-sm mb-4">
                            Convallis metus nisl suscipit eu malesuada...
                          </p>
                          <a
                            href="#"
                            className="text-blue-600 text-sm font-medium hover:underline"
                          >
                            Read More →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pb-10 col-span-2 lg:col-span-1">
            <div className="w-full max-w-[100%] lg:max-w-xs space-y-10 text-sm text-gray-800">
              {/* Search */}
              <div>
                <form className="relative">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full border border-gray-300  py-2 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-2.5 text-gray-500"
                  >
                    <svg
                      width={20}
                      height={20}
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M19 19L14.65 14.65"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </form>
              </div>

              <h3 className="text-[1.5rem] font-semibold mb-4">About me</h3>
              <div className="border px-4 py-10 border-gray-300 text-center">
                <img
                  src="/Image/blog/user-11.webp"
                  alt="Profile"
                  className="w-24 h-24 mx-auto rounded-full mb-4"
                />
                <h4 className="text-lg font-medium">Ravi O'Leigh</h4>
                <p className="text-sm text-gray-500 mb-2">
                  Photographer & Blogger
                </p>
                <p className="text-[1rem] text-gray-500 mb-3 px-5">
                  Lorem ligula eget dolor. Aenean massa. Cum sociis que
                  penatibus magnis dis parturient
                </p>
                <img
                  src="/Image/blog/signature.webp"
                  alt="signature"
                  className="mx-auto h-6"
                />
              </div>

              <h3 className="text-[1.5rem] font-semibold mb-4">Latest Posts</h3>
              <div>
                <div className="space-y-4 border-1 border-gray-300 p-6">
                  {PostArray.map((post, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 py-3 ${
                        idx !== PostArray.length - 1
                          ? "border-b border-gray-300 pb-6"
                          : ""
                      }`}
                    >
                      <a href={post.link}>
                        <img
                          src={post.img}
                          alt="blog"
                          className="w-16 h-16 object-cover"
                        />
                      </a>
                      <div>
                        <p className="text-xs text-gray-400">{post.date}</p>
                        <a href={post.link}>
                          <h4 className="text-sm font-medium hover:underline">
                            {post.title}
                          </h4>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="text-[1.5rem] font-semibold mb-4">Categories</h3>
              <div className="border-1 border-gray-300 p-6">
                <ul className="space-y-2">
                  {[
                    ["Farming", 12],
                    ["Crisp Bread & Cake", 6],
                    ["Milk & Meat", 2],
                    ["Organic Fruits", 8],
                    ["Sea Foods", 0],
                    ["Vegetable", 3],
                  ].map(([name, count], idx) => (
                    <li
                      key={idx}
                      className="flex justify-between pb-3 text-sm text-gray-700 hover:text-blue-600"
                    >
                      <a href="/blog" className="flex items-center">
                        <span className="mr-3 text-[1rem]">
                          <GoDotFill />
                        </span>
                        {name}
                      </a>
                      <span className="text-gray-400">({count})</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="text-[1.5rem] font-semibold mb-4">Popular Tags</h3>
              <div>
                <div className="flex flex-wrap">
                  {[
                    "Summer",
                    "Vintage",
                    "Sunglasses",
                    "Organic Food",
                    "Lifesttyle",
                    "Nature",
                  ].map((tag, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="px-3 py-1 text-sm border border-gray-300 mt-3  hover:bg-gray-100"
                    >
                      {tag}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default BlogPage;
