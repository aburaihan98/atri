import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import SecondaryButton from "../button/SecondaryButton";
import downArrow from "../../assets/marketingAgency/icon/arrow-down.png";
import upArrow from "../../assets/marketingAgency/icon/arrow-up.png";
import globalRefresh from "../../assets/marketingAgency/icon/global-refresh.png";
import Start from "../../assets/marketingAgency/icon/Star.png";
import WhyChooseUs from "../../assets/marketingAgency/images/why-choose-us/why-choose-us.jpg";
import Button from "../button/Button";
import CircleBlob from "../common/CircleBlob";

export function WhyChoose() {
  const [openSection, setOpenSection] = useState("vision");

  return (
    <section className="Container relative bg-[#f8f9fa] relative overflow-hidden">
      <CircleBlob bottom="97px" left="564px" zIndex="80" />
      <div className="">
        <div className="mb-10 sm:mb-12 lg:mb-[60px]">
          <div>
            <div className="flex items-center gap-2.5">
              <SecondaryButton title="WHY CHOOSE US" />
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 sm:gap-4">
              <h2 className="mt-6 sm:mt-8 lg:mt-[30px] text-2xl sm:text-3xl lg:text-[40px] text-slate-800 leading-tight">
                <span className="font-light">We Don’t Follow Templates — </span>{" "}
                <span className="font-medium"></span>
                <br className=" hidden lg:block" />
                <span className="font-medium">We Create, Experiences</span>
              </h2>
              <div className="w-full sm:w-auto">
                <Button title="View More" />
              </div>
            </div>
          </div>
        </div>
        <div className=" lg:hidden relative flex-1 overflow-hidden h-[300px] md:h-[450px] lg:h-[600px]">
          <img
            src={WhyChooseUs}
            alt="Team meeting in bright office"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left Content */}
          <div className="relative flex-1">
            {/* Accordion Sections */}
            <div className="space-y-4 md:space-y-6 mt-4 md:mt-6 lg:mt-0">
              {/* Our Vision */}
              <div className="bg-white py-6 md:py-8 lg:py-10 px-5 md:px-6 lg:px-[30px] shadow-sm overflow-hidden">
                <button
                  onClick={() =>
                    setOpenSection(openSection === "vision" ? null : "vision")
                  }
                  className="w-full flex items-start justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-[#0f1c35] text-[24px] mb-4 md:mb-6 lg:mb-6">
                      Our Vision
                    </span>
                  </div>
                  <img
                    src={openSection === "vision" ? upArrow : downArrow}
                    alt="toggle"
                    className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200"
                  />
                </button>
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openSection === "vision"
                      ? "max-h-[200px] opacity-100 mt-2"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600 text-sm leading-relaxed ">
                    We brings together creativity, strategy, and technology to
                    deliver complete digital solutions. From stunning designs
                    and websites to data-driven marketing campaigns.
                  </p>
                </div>
              </div>

              {/* Our Mission */}
              <div className="bg-white py-10 px-[30px]  shadow-sm overflow-hidden">
                <button
                  onClick={() =>
                    setOpenSection(openSection === "mission" ? null : "mission")
                  }
                  className="w-full flex items-start justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-[#0f1c35] text-[24px] mb-[24px]">
                      Our Mission
                    </span>
                  </div>
                  <img
                    src={openSection === "vision" ? upArrow : downArrow}
                    alt="toggle"
                    className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200"
                  />
                </button>
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openSection === "mission"
                      ? "max-h-[200px] opacity-100 mt-2"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600 text-sm leading-relaxed">
                    To help businesses grow confidently in the digital world
                    through innovative solutions and strategic partnerships.
                  </p>
                </div>
              </div>
            </div>

            {/* Global Brand Agency Badge */}
            <div className="mt-8 md:mt-10 lg:mt-[45px] flex flex-col md:flex-row items-start md:items-center justify-between lg:mb-[65px] ">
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
              <p className="text-sm text-gray-600 max-w-full md:max-w-[180px] mt-3 md:mt-5 lg:mt-0">
                We help businesses grow confidently in the digital world.
              </p>
            </div>

            {/* Bottom Tags */}
            <div className="mt-3 lg:mt-8 flex items-center gap-3 md:gap-5">
              <span className="text-[#0f1c35] text-lg md:text-xl lg:text-[24px] font-semibold">
                Design
              </span>
              <img
                className="w-6 h-6 md:w-7 md:h-7 lg:w-[30px] lg:h-[30px]"
                src={Start}
                alt="start"
              />
              <span className="text-[#0f1c35] text-lg md:text-xl lg:text-[24px] font-medium">
                Brand Strategy
              </span>
            </div>
          </div>
          {/* Image Container */}
          <div className=" hidden lg:block relative flex-1 overflow-hidden h-[300px] md:h-[450px] lg:h-[600px]">
            <img
              src={WhyChooseUs}
              alt="Team meeting in bright office"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
