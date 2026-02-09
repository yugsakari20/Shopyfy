const features = [
  {
    label: "Downlaods",
    icon: "/Icon/Download.svg",
    count: 2,
  },
  {
    label: "Orders",
    icon: "/Icon/Order.svg",
    count: 5,
  },
  {
    label: "Wishlist",
    icon: "/Icon/Wishlist.svg",
    count: 10,
  },
  {
    label: "Gift Box",
    icon: "/Icon/Gift.svg",
    count: 7,
  },
];

const ProfileUI = () => {
  return (
    <>
      <div className="w-full xl:w-[69%] max-w-[900px] bg-white shadow-xl p-8">

        <div className="flex justify-between items-center flex-col sm:flex-row mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src="/Image/user-10.jpg"
                alt="avatar"
                className="w-16 h-16 rounded-full object-cover"
              />
              <span className="absolute bottom-0 right-0 bg-blue-500 text-white text-xs rounded-full p-1">
                📷
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Welcome Mr. Admin!
              </h3>
              <p className="text-sm text-[#55585B] font-medium">
                You have
                <span className="text-blue-600 font-medium px-1">08</span>
                notifications
              </p>
            </div>
          </div>
          <button className="px-5 py-2 text-sm font-medium border border-gray-400 hover:bg-gray-100">
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center justify-center text-center border border-gray-300 p-6 group hover:shadow-md transition"
            >
              <div className="text-black mb-2"><img src={item.icon} alt={item.label} className="size-20" /></div>
              <h4 className="font-semibold text-gray-800">{item.label}</h4>

              <span className="absolute top-4 right-10 bg-blue-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {item.count < 10 ? `0${item.count}` : item.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}


export default ProfileUI