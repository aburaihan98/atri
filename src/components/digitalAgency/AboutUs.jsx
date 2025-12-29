import React from "react";
import A1 from "../../assets/digitalAgency/about/A1.png";
import Abater1 from "../../assets/digitalAgency/about/Abater1.png";
import Abater2 from "../../assets/digitalAgency/about/Abater2.png";
import Abater3 from "../../assets/digitalAgency/about/Abater3.png";
import Button from "../button/Button";
import DotBlob from "../common/DotBlob";
import CircleBlob from "../common/CircleBlob";
import GlowBlob from "../common/GlowBlob";

const avatars = [Abater1, Abater2, Abater3];

export default function AboutUs() {
  return (
    <div className="Container relative bg-[#FAFAFA] text-[#19324D]">
      <DotBlob left="5%" top="38%" />
      <CircleBlob top="22%" right="8%" zIndex="10" />
      <GlowBlob bottom="0%" right="5%" />
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 md:gap-6 lg:gap-8 2xl:gap-11">
        <div className="w-full lg:w-auto order-2 lg:order-1">
          <div className=" flex items-center gap-4 md:gap-6 lg:gap-8 2xl:gap-[30px] mb-6 md:mb-8 lg:mb-10 2xl:mb-[50px] -mr-20">
            <span className="text-[32px] md:text-[45px] lg:text-[60px] 2xl:text-[76px] font-bold">
              17
            </span>
            <span className="text-sm sm:text-base inline-block lg:-rotate-90 origin-bottom-left ml-4 sm:ml-6 lg:ml-[30px] -mb-4 sm:-mb-6 lg:-mb-[30px] lg:whitespace-nowrap">
              Years of working experience
            </span>
          </div>
          <div className="w-full sm:w-auto">
            <div className="flex items-center space-x-[11px]">
              <div className="flex -space-x-4">
                {avatars.map((src, index) => (
                  <img
                    key={index}
                    className={` w-10 2xl:w-[50px] 2xl--[50px] rounded-full border-2 border-white object-cover 
                        ${
                          index === 2 ? "z-30" : index === 1 ? "z-20" : "z-10"
                        }`}
                    src={src}
                    alt={`Client Avatar ${index + 1}`}
                  />
                ))}
                <div className="w-[50px] h-[50px] bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-lg z-50">
                  35K+
                </div>
              </div>
              <div className="text-left text-sm lg:text-base leading-tight text-gray-800 font-medium">
                <p className="">More then 35K</p>
                <p className="mt-1">clients reviews</p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-full lg:w-[416px] h-[300px] sm:h-[500px] lg:h-[530px] order-1 lg:order-2">
          <img
            className="w-full h-full object-cover"
            src={A1}
            alt="About us image"
          />
        </div>
        <div className="w-full lg:w-[504px] order-3">
          <div className="flex items-center gap-2.5 mb-6 lg:mb-[30px]">
            <span className="w-[11px] h-[11px] bg-primary rounded-full "></span>
            <span className="text-[13px]">About Us</span>
          </div>
          <div>
            <p className="text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] mb-4 md:mb-6 lg:mb-8 2xl:mb-10">
              Our Story Begins{" "}
              <span className="font-medium">
                {" "}
                with Vision, <br className="hidden 2xl:block" /> And Grows
                Through Collaboration
              </span>
            </p>
            <p className=" tex-[#5F758C] text-sm sm:text-base mb-6 md:mb-8 lg:mb-10 2xl:mb-[50px]">
              We are a forward-thinking digital agency passionate about
              transforming ideas into impactful experiences. Our team works
              together to build powerful brands, engaging websites, and
              data-driven marketing solutions.
            </p>
            <Button title="Read More" />
          </div>
        </div>
      </div>
    </div>
  );
}
