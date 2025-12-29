import { Check } from "lucide-react";
import A1 from "../../assets/marketingAgency/images/aboutUs/A1.jpg";
import SecondaryButton from "../button/SecondaryButton";
import CheckMark from "../../assets/marketingAgency/icon/check-mark.png";
import Button from "../button/Button";
import DotBlob from "../common/DotBlob";
import CircleBlob from "../common/CircleBlob";

export function AboutUs() {
  return (
    <section className="Container relative">
      <CircleBlob top="83px" left="182px" zIndex="80" />
      <CircleBlob bottom="186px" right="308px" zIndex="80" />
      <div className="">
        <div className=" grid grid-cols-1 lg:grid-cols-12 lg:gap-16">
          {/* Left side - Image with 3D frame */}
          <div className="col-span-12 md:col-span-5 md:w-full h-[300px] md:h-[539px]">
            <img
              src={A1}
              alt="Team collaboration"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Right side - Content */}
          <div className="col-span-12 md:col-span-7 mt-8 md:mt-12">
            {/* Badge */}
            <SecondaryButton title="About Us" />
            {/* Heading */}
            <h2 className=" mt-[30px] text-2xl md:text-3xl lg:text-[40px] text-[#0f1c35] leading-tight">
              Crafting Meaningful Connections
              <br />
              Through Creativity
            </h2>

            {/* Description */}
            <p className=" mt-6 md:mt-8 lg:mt-10 text-gray-600 leading-relaxed">
              We believe great marketing starts with understanding people. Our
              agency focuses on creating meaningful connections between brands
              and audiences through creative design and authentic storytelling.
              Every day we bring life to new by data-driven strategies and a
              desire to inspire real world engagement.
            </p>

            {/* Feature list */}
            <div className="mt-8 md:mt-10 lg:mt-[43px]">
              <div className="flex items-center gap-2 md:gap-">
                <div className="w-5 h-5 rounded-full bg-[#0f1c35] flex items-center justify-center">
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
                <div className="w-5 h-5 rounded-full bg-[#0f1c35] flex items-center justify-center">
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
            <div className="mt-8 md:mt-10 lg:mt-[52px]">
              <Button title="Learn More" className="mt-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
