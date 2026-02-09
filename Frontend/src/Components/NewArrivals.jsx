import ProductGrid from './ProductGrid';
import { FaChevronLeft, FaChevronRight } from './Icons.js'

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
];

const NewArrivals = () => {


  return (
    <>
      <div>
        <section className="pt-14">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 w-full max-w-[1400px] mx-auto">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 relative">
                <p className='text-nowrap text-[2.25rem] mb-3 z-1'>
                  New Arrivals
                </p>
                <img src="/Icon/asset 75.svg" alt="" className='absolute top-[50%] left-[4%] z-0' />
              </h3>
              <hr className='w-1/3 border-t border-gray-300 hidden md:block' />
              <div className="flex items-center gap-4">
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100 hover:text-black transition">
                  <FaChevronLeft size={18} />
                </button>

                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100 hover:text-black transition">
                  <FaChevronRight size={18} />
                </button>
              </div>
            </div>
            <ProductGrid products={products} cols={4} />
          </div>
        </section>
      </div>

    </>
  )
}

export default NewArrivals
