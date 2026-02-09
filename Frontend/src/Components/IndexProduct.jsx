import React from "react";
import { Star } from "lucide-react";

const productsData = [
  {
    title: "Headphones Wireless.",
    category: "Headphones",
    image: "/Image/product/headphone-1.webp",
    price: "$103.20",
    rating: 5,
    reviews: 3,
  },
  {
    title: "Gaming Headphone",
    category: "Headphones",
    image: "/Image/product/headphone-5.webp",
    price: "$123.50",
    rating: 5,
    reviews: 2,
  },
  {
    title: "Galaxy Android Tablet",
    category: "Mobile Tablets",
    image: "/Image/product/mobile-1.webp",
    price: "$288.00",
    rating: 5,
    reviews: 2,
  },
];

const FeaturedProducts = [
  {
    title: "Headphones Wireless.",
    category: "Headphones",
    image: "/Image/product/headphone-8.webp",
    price: "$110.00",
    rating: 5,
    reviews: 3,
  },
  {
    title: "iPhone 14 Pro",
    category: "Mobile Tablets",
    image: "/Image/product/mobile-5.webp",
    price: "$1029.15",
    rating: 5,
    reviews: 2,
  },
  {
    title: "Apple iPad Air",
    category: "Mobile Tablets",
    image: "/Image/product/ipad-1.webp",
    price: "$949.05",
    rating: 5,
    reviews: 2,
  },
];

const SellingProducts = [
  {
    title: "Gaming Headphone",
    category: "Headphones",
    image: "/Image/product/headphone-5.webp",
    price: "$123.50",
    rating: 5,
    reviews: 3,
  },
  {
    title: "Headphones Wireless.",
    category: "Headphones",
    image: "/Image/product/headphone-1.webp",
    price: "$103.20",
    rating: 5,
    reviews: 2,
  },
  {
    title: "Headphone with Mic",
    category: "Headphones",
    image: "/Image/product/headphone-8.webp",
    price: "$110.00",
    rating: 5,
    reviews: 2,
  },
];

const ProductCard = ({ product }) => {
  return (
    <div className="flex gap-6">
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-28 h-28 object-contain rounded-sm bg-gray-200 duration500 hover:scale-120"
        />
      </div>

      <div>
        <p className="text-sm text-gray-500">{product.category}</p>
        <h4 className="text-base font-semibold text-gray-900 hover:text-blue-500 cursor-pointer">
          {product.title}
        </h4>
        <div className="flex items-center text-yellow-500 mt-1">
          {[...Array(product.rating)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
          <span className="ml-2 text-xs text-gray-500">
            ({product.reviews} Review)
          </span>
        </div>
        <p className="text-blue-600 font-semibold mt-1">{product.price}</p>
      </div>
    </div>
  );
};

const ProductSection = ({ title, products }) => {
  return (
    <div>
      <div className="relative">
        <h2 className="text-[1.9rem] font-semibold text-gray-900 mb-6 z-3">{title}</h2>
        <img
          src="/Icon/asset 75.svg"
          alt=""
          className="absolute top-[51%] left-[1%] -z-1 w-20"
        />
      </div>
      <div className="space-y-6">
        {products.map((product, idx) => (
          <React.Fragment key={idx}>
            <ProductCard product={product} />
            {idx < products.length - 1 && <hr className="border-gray-200" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default function IndexProduct() {
  return (
    <>
      <section className="pt-14">
        <div className="container mx-auto px-4">
          <section className="px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            <ProductSection title="Discount Products" products={productsData} />
            <ProductSection
              title="Featured Products"
              products={FeaturedProducts}
            />
            <ProductSection
              title="Selling Products"
              products={SellingProducts}
            />
          </section>
        </div>
      </section>
    </>
  );
}
