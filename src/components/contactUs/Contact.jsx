import Phone from "../../assets/contact-us/phone.png";
import Email from "../../assets/contact-us/email.png";
import Location from "../../assets/contact-us/location.png";

export default function Contact() {
  return (
    <section className="Container relative bg-[#FAFAFA]">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* LEFT :: FORM */}
          <div className="bg-white py-8 md:py-10 lg:py-[50px] px-4 md:px6 lg:px-[30px] order-2 md:order-1">
            <form className="space-y-4 sm:space-y-5 lg:space-y-[30px]">
              {/* Name */}
              <div>
                <label className=" block text-[#5F758C] font-light mb-3 md:mb-4 lg:mb-5">
                  Name*
                </label>
                <input
                  type="text"
                  placeholder="Name.."
                  className="w-full py-3 sm:py-4 lg:py-5 px-4 sm:px-5 lg:px-[30px] border border-[#DADADA]  outline-none focus:border-primary placeholder:text-[#19324D]"
                />
              </div>

              {/* Email */}
              <div>
                <label className=" block text-[#5F758C] font-light mb-3 md:mb-4 lg:mb-5">
                  Email*
                </label>
                <input
                  type="email"
                  placeholder="Enter Your Email..."
                  className="w-full py-3 sm:py-4 lg:py-5 px-4 sm:px-5 lg:px-[30px] border border-[#DADADA]  outline-none focus:border-primary placeholder:text-[#19324D]"
                />
              </div>

              {/* Message */}
              <div>
                <label className=" block text-[#5F758C] font-light mb-3 md:mb-4 lg:mb-5">
                  Message*
                </label>
                <textarea
                  rows="4"
                  placeholder="Write Your Message"
                  className="w-full py-3 sm:py-4 lg:py-5 px-4 sm:px-5 lg:px-[30px] border border-[#DADADA]  outline-none focus:border-primary placeholder:text-[#19324D]"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button className="w-full bg-primary text-[#19324D] py-[18px]  font-medium rounded-b-[2px] rounded-t-[2px] rounded-tl-[8px] hover:bg-primary transition cursor-pointer">
                Send Message
              </button>
            </form>
          </div>

          {/* RIGHT :: TEXT CONTENT */}
          <div className="space-y-3 sm:space-y-4 px-4 sm:px-6 lg:px-4 order-1 md:order-2">
            <span className="font-semibold text-xs sm:text-sm mb-[30px]">
              <span className="text-primary">●</span> CONTACT US
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-light text-[#13202C] leading-tight mt-4 md:mt-6 lg:mt-[30px] mb-6 md:mb-8 lg:mb-10">
              Let&apos;s Create <br className="hidden sm:block" />
              <span className="text-[#19324D] font-medium">
                Something Amazing!
              </span>
            </h2>

            <p className="text-sm sm:text-base text-gray-500 max-w-md">
              We are a forward-thinking digital agency passionate about
              transforming ideas into impactful experiences.
            </p>

            <div className="flex items-center gap-3 pt-3 sm:pt-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 text-base sm:text-lg flex-shrink-0 flex items-center justify-center bg-[#C4EE18] rounded-full text-[#19324D]">
                <img src={Phone} alt="Phone" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Call Us
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#19324D]">
                  012 4657 999
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-3 sm:pt-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 text-base sm:text-lg flex-shrink-0 flex items-center justify-center bg-[#C4EE18] rounded-full text-[#19324D]">
                <img src={Email} alt="Email" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Email On
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#19324D]">
                  info@atridemo.com
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-3 sm:pt-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 text-base sm:text-lg flex-shrink-0 flex items-center justify-center bg-[#C4EE18] rounded-full text-[#19324D]">
                <img src={Location} alt="Location" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Visit Us
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#19324D]">
                  115 North 6th St, New York, NY 10027 USA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
