import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaVimeoV } from "./Icons.js";

const Footer = () => {
  const iconMap = {
    facebook: FaFacebookF,
    twitter: FaTwitter,
    linkedin: FaLinkedinIn,
    vimeo: FaVimeoV,
  };
  const icons = [
    { name: "facebook", href: "https://www.facebook.com/" },
    { name: "twitter", href: "https://twitter.com/" },
    { name: "linkedin", href: "https://www.linkedin.com/" },
    { name: "vimeo", href: "https://vimeo.com/" },
  ];
  return (
    <footer className="bg-[#f6f7f9] pt-20 pb-10 text-[#1d1d1d] text-sm">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="inline-block mb-4">
              <img src="/Icon/asset 0.svg" alt="logo" className="h-8" />
            </Link>
            <p className="mb-4 text-lg font-medium text-gray-900">
              We are a team of designers and developers that create high quality
              WordPress
            </p>
            <div className="flex gap-3 mt-4">
              {icons.map(({ name, href }, i) => {
                const IconComponent = iconMap[name];
                return (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white shadow rounded flex items-center justify-center text-[#1d1d1d] hover:text-white hover:bg-[#0989ff] transition"
                  >
                    <IconComponent className="text-sm" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-4">My Account</h4>
            <ul className="space-y-2 font-bold text-gray-500 list-disc pl-5">
              <li>
                <a href="#">Track Orders</a>
              </li>
              <li>
                <a href="#">Shipping</a>
              </li>
              <li>
                <a href="#">Wishlist</a>
              </li>
              <li>
                <a href="#">My Account</a>
              </li>
              <li>
                <a href="#">Order History</a>
              </li>
              <li>
                <a href="#">Returns</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-4">Information</h4>
            <ul className="space-y-2 text-gray-500 list-disc font-bold pl-5">
              <li>
                <a href="#">Our Story</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms &amp; Conditions</a>
              </li>
              <li>
                <a href="#">Latest News</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-4">Talk To Us</h4>
            <div className="text-gray-600 space-y-3">
              <p className="text-md font-medium text-gray-800">
                Got Questions? Call us
              </p>
              <h4 className="text-lg font-bold text-black">
                <a href="tel:+67041390762">+670 413 90 762</a>
              </h4>
              <p className="flex items-center gap-2 text-gray-800 font-medium">
                <img src="/Icon/asset 83.svg" alt="" />
                <a href="mailto:shofy@support.com">shofy@support.com</a>
              </p>
              <p className="flex items-start gap-2 text-gray-800 font-medium">
                <img src="/Icon/asset 84.svg" alt="" />
                <a
                  href="https://www.google.com/maps/place/Sleepy+Hollow+Rd,+Gouverneur,+NY+13642,+USA"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  79 Sleepy Hollow St.
                  <br />
                  Jamaica, New York 1432
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-xs">
          <p className="text-[1rem]">
            © 2025 All Rights Reserved | vue nuxt 3 Template by{" "}
            <Link to="/" className="text-[#0989ff] hover:underline">
              ThemePure
            </Link>
          </p>
          <div className="mt-4 md:mt-0">
            <img src="/Image/asset 53.webp" alt="Payments" className="h-10" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
