import A1 from "../../assets/marketingAgency/images/aboutUs/A1.jpg";
import CheckMark from "../../assets/marketingAgency/icon/check-mark.png";
import globalRefresh from "../../assets/marketingAgency/icon/global-refresh.png";
import CircleBlob from "../common/CircleBlob";

export function AboutUsAboutUs() {
  return (
    <section className="Container relative">
      <CircleBlob top="128px" left="173px" zIndex="50" />
      <CircleBlob bottom="146px" right="305px" zIndex="50" />
      <div className="">
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Left side - Image with 3D frame */}
          <div className="">
            <img
              src={A1}
              alt="Team collaboration"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right side - Content */}
          <div className="">
            {/* Badge */}
            <div className="flex items-center gap-2.5">
              <span className="w-[11px] h-[11px] bg-primary rounded-full" />
              <span className="text-[11px] md:text-[13px] text-slate-800 uppercase">
                About Us
              </span>
            </div>
            {/* Heading */}
            <h2 className="font-light mt-[30px] text-2xl md:text-3xl lg:text-[40px] text-[#0f1c35] leading-tight">
              Our Story Begins <span> with Vision, And </span>
              <br />
              Grows Through Collaboration
            </h2>
            {/* Description */}
            <p className=" mt-6 md:mt-8 lg:mt-10 text-gray-600 leading-relaxed">
              We believe great marketing starts with understanding people. Our
              agency focuses on creating meaningful connections between brands
              and audiences through creativity, design, and authentic
              storytelling. Every idea we bring to life is driven by passion,
              purpose, and a desire to make brands truly unforgettable. We blend
              innovation with practical strategy to create meaningful solutions
              that adapt to your needs, simplify complexity, and unlock new
              opportunities for success
            </p>
            {/* Feature list */}
            <div className="mt-8 md:mt-10 lg:mt-[43px]">
              <div className="flex items-center gap-2 md:gap-">
                <div className="flex items-center justify-center">
                  <img
                    src={CheckMark}
                    alt="Check mark"
                    className="w-2.5 h-2.5 md:w-3 md:h-3"
                  />
                </div>
                <span className="text-[#0f1c35]">
                  Fast turnarounds on paid ad-free media
                </span>
              </div>
              <div className="flex items-center gap-3 mt-[25px]">
                <div className="flex items-center justify-center">
                  <img
                    src={CheckMark}
                    alt="Check mark"
                    className="w-2.5 h-2.5 md:w-3 md:h-3"
                  />
                </div>
                <span className="text-[#0f1c35] ">
                  Fast documentation and a quick and easy service
                </span>
              </div>
              <div className="flex items-center gap-3 mt-[25px]">
                <div className="flex items-center justify-center">
                  <img
                    src={CheckMark}
                    alt="Check mark"
                    className="w-2.5 h-2.5 md:w-3 md:h-3"
                  />
                </div>
                <span className="text-[#0f1c35] ">
                  Customer service that is second-to-none
                </span>
              </div>
              <div className="flex items-center gap-3 mt-[25px]">
                <div className="flex items-center justify-center">
                  <img
                    src={CheckMark}
                    alt="Check mark"
                    className="w-2.5 h-2.5 md:w-3 md:h-3"
                  />
                </div>
                <span className="text-[#0f1c35] ">
                  Customer service that is second-to-none
                </span>
              </div>
            </div>
            {/* CTA Button */}
            <div className="mt-8 md:mt-10 lg:mt-[45px] flex flex-col md:flex-row items-start md:items-center gap-[64px] mb-10 md:mb-12 lg:mb-[65px] ">
              <div className="flex items-center gap-3 md:gap-5">
                <div className="w-10 h-10 md:w-[42px] md:h-[42px] bg-primary rounded-full flex items-center justify-center">
                  <img
                    className="w-5 h-5 md:w-6 md:h-6"
                    src={globalRefresh}
                    alt=""
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0f1c35]">
                    We're Global
                  </p>
                  <p className="text-xs text-[#0f1c35]">Brand Agency</p>
                </div>
              </div>
              <div className="hidden md:block h-px w-8 bg-gray-300"></div>
              <p className="text-sm text-gray-600 max-w-full md:max-w-[180px]">
                We help businesses grow confidently in the digital world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
