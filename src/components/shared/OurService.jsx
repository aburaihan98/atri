import { ArrowRight, ArrowUpRight } from "lucide-react";

import S1 from "../../assets/digitalAgency/icons/our-service/service1.png";
import S2 from "../../assets/digitalAgency/icons/our-service/service2.png";
import S3 from "../../assets/digitalAgency/icons/our-service/service3.png";
import S4 from "../../assets/digitalAgency/icons/our-service/service4.png";
import S5 from "../../assets/digitalAgency/icons/our-service/service5.png";
import S6 from "../../assets/digitalAgency/icons/our-service/service6.png";
import ArtisticDesignersModernWorkspace from "../../assets/digitalAgency/image/our-service/ArtisticDesignersModernWorkspace.png";
import Button from "../button/Button";
import leftArrow from "../../assets/digitalAgency/icons/service/left-arrow.png";
import uprightArrow from "../../assets/digitalAgency/icons/service/up-right-arrow.png";
import { useState } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "../common/SectionHeader";
import DotBlob from "../common/DotBlob";
import CircleBlob from "../common/CircleBlob";
import GlowBlob from "../common/GlowBlob";

const services = [
  {
    id: 1,
    icon: S1,
    title: "Branding",
    description:
      "From brand identity and logo design to web development, digital marketing, and content creation",
  },
  {
    id: 2,
    icon: S2,
    title: "Social Media",
    description:
      "From brand identity and logo design to web development, digital marketing, and content creation",
  },
  {
    id: 3,
    icon: S3,
    title: "Web Development",
    description:
      "From brand identity and logo design to web development, digital marketing, and content creation",
  },
  {
    id: 4,
    icon: S4,
    title: "Digital Strategy",
    description:
      "From brand identity and logo design to web development, digital marketing, and content creation",
  },
  {
    id: 5,
    icon: S5,
    title: "UI / UX Design",
    description:
      "From brand identity and logo design to web development, digital marketing, and content creation",
  },
  {
    id: 6,
    icon: S6,
    title: "Photography",
    description:
      "From brand identity and logo design to web development, digital marketing, and content creation",
  },
];

export default function OurService({ bgColor }) {
  return (
    <section
      className="Container relative"
      style={{ backgroundColor: bgColor }}
    >
      <DotBlob bottom="10%" right="5%" />
      <CircleBlob bottom="20%" left="5%" zIndex="10" />
      <GlowBlob top="5%" left="35%" />
      <div className="">
        <div className="mb-4 sm:mb-6 lg:mb-2.5">
          <SectionHeader
            label="our services"
            lightTitle="Transforming Businesses"
            boldTitle="With"
            breakTitle="Powerful Digital Solutions"
            buttonText="View More"
          />
        </div>
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-4 md:gap-x-8 lg:gap-x-12 2xl:gap-x-[74px]">
          {services.map((service) => (
            <Link
              to={`/service/${service.id}`}
              key={service.title}
              className="pt-8 sm:pt-10 lg:pt-[50px] pb-6 sm:pb-8 lg:pb-10 group border-b border-slate-200 cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-0">
                <div className="flex-1">
                  <div className="flex items-center [16px] md:[22px] lg:[28px] 2xl:[34px] mb-5 md:mb-8 lg:mb-[42px] 2xl:mb-[52px]">
                    <div className="w-[42px] h-[42px] sm:w-12 sm:h-12 lg:w-[52px] lg:h-[52px] shrink-0">
                      <img src={service?.icon} alt={service?.title} />
                    </div>
                    <h3 className="text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] font-medium text-slate-800">
                      {service.title}
                    </h3>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 md:gap-6 lg:gap-6 2xl:gap-[35px]">
                    <p className="text-sm sm:text-base">
                      {service.description}
                    </p>
                    <div className="flex items-end gap-4 md:gap-6 lg:gap-6 2xl:gap-9">
                      <div className=" w-full sm:w-[120px] lg:w-[146px] h-[60px] md:h-20 lg:h-[95px] 2xl:h-[111px] opacity-0 group-hover:opacity-100">
                        <img
                          src={ArtisticDesignersModernWorkspace}
                          alt="Branding workspace"
                          className=" w-full h-full object-cover"
                        />
                      </div>
                      <div className="relative w-10 h-10">
                        <img
                          src={uprightArrow}
                          className="absolute inset-0 opacity-100 group-hover:opacity-0 transition-opacity"
                        />
                        <img
                          src={leftArrow}
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
