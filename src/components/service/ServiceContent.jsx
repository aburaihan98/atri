import { Link } from "react-router-dom";
import LeftArrow from "../../assets/service/left-arrow.png";
import NetworkingTeam from "../../assets/service/networking-team.jpg";
import Button from "../button/Button";
import ServiceFaq from "./ServiceFaq";
import GirlImage from "../../assets/service/girl-image.jpg";
import Phone from "../../assets/contact-us/phone.png";
import Email from "../../assets/contact-us/email.png";
import Location from "../../assets/contact-us/location.png";
import { useState } from "react";

const tableOfContents = [
  "Web Development",
  "Branding",
  "UI/UX Design",
  "Digital Strategy",
  "Social media",
];

export function ServiceContent() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="bg-[#FAFAFA] Container">
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-[50px] md:gap-[80px] lg:gap-[110px] 2xl:gap-[134px]">
        {/* Left Sidebar - Table of Contents */}
        <aside className="lg:col-span-4">
          <div className="bg-white py-8 md:py-10 lg:py-[50px] px-5 md:px-6 lg:px-[30px]">
            <h3 className="text-2xl md:text-3xl lg:text-[40px] font-medium text-[#0f1c35] mb-6 md:mb-8 lg:mb-[30px] uppercase tracking-wide">
              Services
            </h3>
            <div className=" space-y-2.5">
              {tableOfContents.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <div key={index}>
                    <Link
                      to="#"
                      onClick={() => setActiveIndex(index)}
                      className={`p-4 sm:p-5 lg:p-[30px]
                border border-[#DADADAF2]
                flex items-center justify-between
                transition-colors duration-300
                ${isActive ? "text-[#19324D]" : "text-[#5F758C]"}
              `}
                    >
                      <span className="text-base md:text-lg lg:text-[20px]">
                        {item}
                      </span>
                      <img src={LeftArrow} alt="LeftArrow" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="relative h-[300px] md:h-[350px] lg:h-[376px] mt-10 md:mt-12 lg:mt-[60px]">
            <img src={GirlImage} alt="GirlImage" />
            <div className="relative -mt-6 flex justify-center">
              <Button title="Discover Our Company" />
            </div>
          </div>
          <div className="-mt-6 md:mt-[172px] lg:mt-[86px]">
            <div className="flex items-center gap-3">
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
        </aside>
        {/* Right Content Area */}
        <article className="lg:col-span-8 w-full">
          {/* Featured Image */}
          <div className=" w-full h-[300px] md:h-[400px] lg:h-[500px] mb-8 md:mb-10 lg:mb-[50px]">
            <img
              src={NetworkingTeam}
              alt="Business professionals collaborating"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Content */}
          <div className="w-full">
            <h2 className="text-2xl md:text-3xl lg:text-[40px] font-medium text-[#0f1c35] mb-6 md:mb-8 lg:mb-10">
              Branding
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 lg:mb-[30px]">
              Our branding service focuses on creating a strong, memorable
              identity that reflects who you are and what you stand for. From
              logo design to complete visual systems, we craft brands that build
              trust, stand out in the market, and leave a lasting impression on
              your audience.
            </p>

            <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 lg:mb-[30px]">
              We don’t just design logos — we build brand experiences. Our team
              blends strategy, creativity, and storytelling to shape a unique
              identity that connects emotionally with your customers and
              elevates your brand above the competition. A powerful brand is
              more than visuals — it’s a feeling. Our branding service helps you
              discover your voice, define your personality, and create a
              cohesive identity that inspires loyalty and drives meaningful
              engagement. Our branding service is crafted for businesses that
              want to make a bold, luxurious statement. We develop refined
              identities with precision, clarity, and elegance — ensuring your
              brand feels premium, professional, and unforgettable across every
              touchpoint.
            </p>

            <h3 className="text-gray-600 leading-relaxed mb-4 md:mb-6 lg:mb-[30px]">
              Great branding starts with strategy. We dive deep into your
              market, audience, and goals to build a brand identity that not
              only looks stunning but also drives recognition, trust, and
              long-term business growth. We make branding easy. Our team creates
              clear, modern, and visually appealing identities that represent
              your business in the best way possible. From colors and fonts to
              messaging and logo design, we deliver a complete brand that’s
              ready to shine.
            </h3>

            <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 lg:mb-[30px]">
              Great branding starts with strategy. We dive deep into your
              market, audience, and goals to build a brand identity that not
              only looks stunning but also drives recognition, trust, and
              long-term business growth. We make branding easy. Our team creates
              clear, modern, and visually appealing identities that represent
              your business in the best way possible. From colors and fonts to
              messaging and logo design, we deliver a complete brand that’s
              ready to shine.
            </p>
            <Button title="Get Started Now" />
          </div>
          <ServiceFaq />
        </article>
      </div>
    </section>
  );
}
