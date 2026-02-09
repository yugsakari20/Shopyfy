import React from 'react'
import HistorySection from '../Components/HistorySection'
import TeamWorkSection from '../Components/TeamWorkSection'
import ClientSays from '../Components/ClientSays'

const AboutPage = () => {
  const History = [{
    id: 1,
    year: 2016,
    image: "/Image/about/history-1.webp"
  }, {
    id: 2,
    year: 2017,
    image: "/Image/about/history-2.webp"
  }, {
    id: 3,
    year: 2018,
    image: "/Image/about/history-1.webp"
  }, {
    id: 4,
    year: 2019,
    image: "/Image/about/history-2.webp"
  }]
  return (
    <>
      <main className="mx-auto px-4">

        <section className='w-full max-w-[1400px] mx-auto'>
          <div className="py-24 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mb-10">
                <span className="text-sm text-blue-600 uppercase">History</span>
                <h3 className="text-[26px] sm:text-[32px] md:text-[40px] lg:text-[48px] xl:text-[56px] font-semibold mt-2 leading-snug sm:leading-tight">
                  Well-coordinated Teamwork Speaks About Us
                </h3>

              </div>
              <div className="mb-10">
                <img src="/Image/about/about-big-1.webp" alt="About" className="w-full" />
              </div>
              <div className="max-w-[81%] text-[#55585B] space-y-4 mx-auto text-lg">
                <p>
                  We are thrilled to offer you a wide range of products that you won't find anywhere else. Whether you're
                  shopping for clothing, accessories, gadgets, or home decor, we have something for everyone.
                </p>
                <p>
                  Our commitment to quality is reflected in every product we offer. We work with top suppliers and manufacturers to ensure that every item we sell meets our high standards for durability, performance, and style. And with a user-friendly interface and intuitive navigation, shopping on our site is a breeze. We understand that security is a top concern for online shoppers, which is why we employ the latest encryption technologies and follow industry best practices to keep your personal information safe. And with fast, reliable shipping options, you can enjoy your purchases in no time.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-between gap-y-10 max-w-[81%] mx-auto">
              {[
                { count: "750+", label: "Happy Customers", img: "/Icon/Happy Customers.svg" },
                { count: "2016", label: "Founding Year", img: "/Icon/Founding Year.svg" },
                { count: "120+", label: "Product Orders", img: "/Icon/Product Orders.svg" },
                { count: "60+", label: "Quality Products", img: "/Icon/Quality Products.svg" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4 w-full sm:w-1/2 lg:w-auto">
                  <div className="text-blue-600 text-3xl">
                    <span><img src={item.img} alt="" className='size-10' /></span>
                  </div>
                  <div>
                    <h4 className="text-[40px] font-bold">{item.count}</h4>
                    <p className="text-[#55585B] font-medium">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HistorySection History={History} />

        <TeamWorkSection />

        <ClientSays />
      </main>
    </>
  )
}

export default AboutPage
