import React from 'react'
import ProductGrid from './ProductGrid';
import ProductTabs from './ProductTabs';

const TrendingProduct = () => {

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
    {
      id: 7,
      title: "DeepCool Air Cooler",
      category: "CPU Heat Pipes",
      image: "/Image/asset 28.webp",
      price: 80,
      rating: 4.8,
      reviews: 5
    },
    {
      id: 7,
      title: "Antec Air Cooler",
      category: "CPU Heat Pipes",
      image: "/Image/asset 29.webp",
      price: 80,
      rating: 3.9,
      reviews: 2
    }
  ];

  const tabs = ['New', 'Featured', 'Top Sellers'];

  return (
    <>
      <div>
        <section className="pt-14">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 w-full max-w-[1400px] mx-auto">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 relative">
                <p className='text-nowrap text-[2.25rem] mb-3'>
                  Trending Products
                </p>
                <img src="/Icon/asset 75.svg" alt="" className='absolute top-[50%] left-[5%] -z-1' />
              </h3>
              <hr className='w-1/3 border-t border-gray-300 hidden md:block' />
              <ProductTabs tabs={tabs}/>
            </div>
            <ProductGrid products={products} cols={4} />
          </div>
        </section>

      </div>

    </>
  )
}

export default TrendingProduct
