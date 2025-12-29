import "../../index.css";
import { CiFacebook, CiLinkedin } from "react-icons/ci";
import {
  FaXTwitter,
  FaWhatsapp,
  FaInstagram,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import Logo from "../../assets/footer/footer-logo.png";
import FooterBg from "../../assets/footer/footer-bg.png";

export default function Footer() {
  return (
    <footer
      className="text-gray-300 relative"
      style={{
        backgroundImage: `url(${FooterBg})`,
      }}
    >
      <div className="px-4 sm:px-6 lg:px-8 xl:px-20 max-w-[1920px] mx-auto  pt-12 sm:pt-16 lg:pt-24">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 pb-10 sm:pb-12 lg:pb-[70px] border-b border-gray-700">
          {/* Contact Us */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white">
              Contact Us
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <li className="flex items-center gap-2">
                <FaPhone className="text-[#C4EE18] flex-shrink-0" />
                +121-951-2065
              </li>
              <li className="flex items-center gap-2">
                <MdOutlineEmail className="text-[#C4EE18]" />
                info@digitalteam.com
              </li>
              <li className="flex items-center gap-2">
                <FaLocationDot className="text-[#C4EE18]" />
                <div>
                  <p>115 North 6th St.</p>
                  <p>New York, NY 10027 USA</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Service</h3>
            <ul className="space-y-3">
              <li>Branding & Identity</li>
              <li>Web Design & Dev</li>
              <li>Mobile App Development</li>
              <li>UI/UX Designing</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Information</h3>
            <ul className="space-y-3">
              <li>FAQ</li>
              <li>Terms of Use</li>
              <li>Privacy Policy</li>
              <li>Payment Method</li>
              <li>Pricing</li>
            </ul>
          </div>

          {/* Brand + Subscribe */}
          <div>
            <img
              src={Logo}
              alt="Footer logo"
              className="w-[120px] sm:w-[145px] lg:w-[165px] h-auto mb-5 sm:mb-6 lg:mb-[30px]"
            />
            <p className="text-gray-400 mb-4 sm:mb-5 lg:mb-6 text-sm sm:text-base">
              Our team is always ready to listen, collaborate, and create
              strategies that move your business forward.
            </p>

            {/* Subscribe Input */}
            <div className="flex items-center bg-white overflow-hidden w-full mb-4 sm:mb-5 ">
              <input
                type="email"
                placeholder="Email address"
                className="px-3 py-2 sm:py-2.5 text-sm sm:text-base w-full text-black outline-none"
              />
              <button className="subscribe-input text-sm sm:text-base whitespace-nowrap">
                Subscribe
              </button>
            </div>

            {/* Social Icons */}
            <div className=" flex gap-3 sm:gap-4 text-lg sm:text-xl mt-4 sm:mt-5 cursor-pointer">
              <CiFacebook />
              <FaInstagram />
              <FaXTwitter />
              <CiLinkedin />
              <FaWhatsapp />
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 text-xs sm:text-sm mt-5 sm:mt-6 px-2 pb-6 sm:pb-8 lg:pb-[30px]  text-gray-400">
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6">
            <p>Terms & Condition</p>
            <p>Privacy Policy</p>
          </div>
          <p>
            © Copyright <span className="text-[#C4EE18]">ATRI</span> Proudly
            Powered by <span className="text-lime-400">OptiByte</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
