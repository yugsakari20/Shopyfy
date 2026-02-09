import React from 'react'

const TeamWorkSection = () => {
  const teamWorkData = [{
    id: 1,
    title: "We have something for everyone.",
    image: "/Icon/teamwork1.svg"
  }, {
    id: 2,
    title: "We’ll be glad to work with you!",
    image: "/Icon/teamwork2.svg"
  }, {
    id: 3,
    title: "Whether you're shopping for clothing",
    image: "/Icon/teamwork3.svg"
  }, {
    id: 4,
    title: "We work with top  suppliers",
    image: "/Icon/teamwork4.svg"
  }]
  return (
    <>
      <div>
        <div className="py-28 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-[2.75rem] font-bold mb-16 max-w-[400px] mx-auto">Take a Look at our Team's Work</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamWorkData.map((text, i) => (
                <div key={i} className="px-6 py-20 border border-gray-300">
                  <div className="flex justify-center items-center mb-4 text-3xl">
                    <img src={text.image} alt="" />
                  </div>
                  <h4 className="text-[1.25rem] text-center font-semibold text-gray-700 max-w-[200px] mx-auto">{text.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default TeamWorkSection
