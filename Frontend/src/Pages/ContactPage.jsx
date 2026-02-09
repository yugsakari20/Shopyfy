import React, { useState } from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaCheck } from '../Components/Icons.js'

const ContactPage = () => {
  const [checked, setChecked] = useState(false);
  return (
    <>
      <div>
        <div className="bg-white py-20">
          {/* Page Heading */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Keep In Touch with Us</h2>
            <p className="text-sm text-gray-500 mt-1">Home • Contact</p>
          </div>

          <div className="max-w-6xl mx-auto shadow-lg px-4 grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

            <div className="lg:col-span-2 bg-white rounded-lg p-8">
              <h3 className="text-xl font-semibold mb-6">Sent A Message</h3>
              <form className="space-y-4">

                <div className="mb-4 border border-gray-300 px-4 py-3 flex items-center relative">
                  <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
                    Your Name
                  </span>
                  <input
                    id="name"
                    type="name"
                    placeholder="Your Name"
                    className="w-full text-md bg-transparent focus:outline-none"
                  />
                </div>

                <div className="mb-4 border border-gray-300 px-4 py-3 flex items-center relative">
                  <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
                    Your Email
                  </span>
                  <input
                    id="email"
                    type="email"
                    placeholder="Your Email"
                    className="w-full text-md bg-transparent focus:outline-none"
                  />
                </div>

                <div className="mb-4 border border-gray-300 px-4 py-3 flex items-center relative">
                  <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
                    Subject
                  </span>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Write Your Subject"
                    className="w-full text-md bg-transparent focus:outline-none"
                  />
                </div>

                <div className="mb-4 border border-gray-300 px-4 py-3 flex items-center relative">
                  <span className="absolute -top-2 left-4 bg-white px-2 text-sm font-medium text-gray-700">
                    Your Email
                  </span>

                  <textarea
                    id="message"
                    type="text"
                    rows={5}
                    placeholder="Write Your Message Here ......."
                    className="w-full text-md bg-transparent focus:outline-none"
                  ></textarea>
                </div>

                <label className="flex items-start gap-2 cursor-pointer select-none">
                  <div
                    className={`h-5 w-5 flex items-center justify-center border border-gray-400 rounded-none transition duration-150 ${checked ? "bg-blue-600 border-blue-600" : ""
                      }`}
                  >
                    {checked && <FaCheck className="text-white text-[10px]" />}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => setChecked(!checked)}
                  />
                  <span className="text-sm text-[#55585B]">
                    Save my name, email, and website in this browser for the next time I comment.
                  </span>
                </label>

                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="space-y-6 flex flex-col pb-20 lg:pb-0 justify-center h-full">
              <div className="flex flex-row lg:flex-col px-10 lg:px-0 items-start gap-4">
                <img src="/Image/contact-icon-1.webp" alt="Email" className="w-16 h-16" />
                <div className='text-[1.1rem]'>
                  <p className="text-[#55585B] font-medium">contact@shofy.com</p>
                  <p className="text-[#010F1C] font-semibold">+670 413 90 762</p>
                </div>
              </div>
              <div className="flex flex-row lg:flex-col px-10 lg:px-0 items-start gap-4">
                <img src="/Image/contact-icon-2.webp" alt="Location" className="w-16 h-15" />
                <p className="text-[1.1rem] text-[#010F1C] font-semibold max-w-[200px]">84 sleepy hollow st. Jamaica, New York 1432</p>
              </div>
              <div className="flex flex-row lg:flex-col px-10 lg:px-0 items-start gap-4">
                <img src="/Image/contact-icon-3.webp" alt="Social" className="w-16 h-15" />
                <div>
                  <p className="text-[1.1rem] font-semibold text-[#010F1C]">Find us on social media</p>
                  <div className="flex mt-1">
                    <a href="#" className="text-black bg-white hover:bg-blue-500 hover:text-white border-1 border-gray-300 p-3">
                      <FaFacebookF />
                    </a>
                    <a href="#" className="text-black bg-white hover:bg-blue-500 hover:text-white border-t border-b border-gray-300 p-3">
                      <FaTwitter />
                    </a>
                    <a href="#" className="text-black bg-white hover:bg-blue-500 hover:text-white border-1 border-gray-300 p-3">
                      <FaLinkedinIn />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16 h-[400px] container mx-auto px-4">
            <iframe
              title="Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d232.43729829166438!2d72.82082207500937!3d21.23197657018771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04fd1d8508c75%3A0x992886c7e5f89393!2sRed%20%26%20White%20Skill%20Education!5e0!3m2!1sen!2sin!4v1754127161626!5m2!1sen!2sin"
              className="w-full h-full  max-w-6xl mx-auto"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>
    </>
  )
}

export default ContactPage
