import React from 'react'

const ClientSays = () => {

  return (
    <>
      <section className='container max-w-[1400px] mx-auto px-4 py-20'>
        <div className="bg-[url(/Image/about/author-bg.webp)] bg-cover bg-center">

          <div className='grid grid-cols-1 lg:grid-cols-2 items-center gap-8 bg-black/50'>
            <div className="relative z-10 xl:py-20">
              <div className="pt-8 pr-6 pl-9 pb-7 sm:pt-10 sm:pr-8 sm:pl-10 sm:pb-8 md:pt-14 md:pr-12 md:pl-16 md:pb-10 lg:pt-16 lg:pr-14 lg:pl-20 lg:pb-12">
                <div className="flex items-center p-3 mb-6 bg-white w-fit rounded-[40px] gap-3 mx-auto lg:mx-0">
                  <div className="">
                    <img src="/Image/about/user-4.webp" alt="user" className="w-13 h-13 rounded-full object-cover" />
                  </div>
                  <div className='pr-3'>
                    <h3 className="text-[1rem] font-bold">Theodore Handle</h3>
                    <span className="text-gray-600 text-[0.9rem]">UI/UX design</span>
                  </div>
                </div>
                <div className=''>
                  <p className="text-white text-[1.5rem] font-medium mb-4 w-full lg:max-w-[440px] mx-auto lg:mx-0">
                    We work with top suppliers and manufacturers to ensure that every item we sell meets our high standards
                    for durability, performance, and style.
                  </p>
                </div>
              </div>
            </div>

            <div className="">
              {/* <div className='pt-35 sm:ml-20 xl:ml-55 pr-15 pb-29 grid grid-cols-2 items-center'> */}
              <div className="pt-10 sm:pt-16 lg:pt-20 pb-7 sm:pb-10 lg:pb-14 px-4 sm:pr-6 lg:pr-10 sm:px-5 xl:ml-14 grid grid-cols-2 items-center">


                <div className="flex justify-center items-center py-10 border-b border-r border-white">
                  <img src="/Image/about/logo_01.webp" alt={`Brand 1`} className="max-h-15 mx-2" />
                </div>
                <div className="flex justify-center items-center py-10 border-b border-white">
                  <img src="/Image/about/logo_02.webp" alt={`Brand 2`} className="max-h-15 mx-2" />
                </div>
                <div className="flex justify-center items-center py-10 border-r border-white">
                  <img src="/Image/about/logo_03.webp" alt={`Brand 3`} className="max-h-15 mx-2" />
                </div>
                <div className="flex justify-center items-center py-10">
                  <img src="/Image/about/logo_04.webp" alt={`Brand 4`} className="max-h-15 mx-2" />
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default ClientSays
