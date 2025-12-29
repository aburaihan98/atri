import React, { useState } from "react";
import Video from "../../assets/digitalAgency/icons/Video.png";
import BannerImage1 from "../../assets/businessConsulting/image/banner/banner1.png";
import BannerImage2 from "../../assets/businessConsulting/image/banner/banner2.jpg";
import BannerImage3 from "../../assets/businessConsulting/image/banner/banner3.jpg";
import Abater1 from "../../assets/digitalAgency/about/Abater1.png";
import Abater2 from "../../assets/digitalAgency/about/Abater2.png";
import Abater3 from "../../assets/digitalAgency/about/Abater3.png";
import Facebook from "../../assets/socialIcon/facebook.png";
import Instagram from "../../assets/socialIcon/instagram.png";
import Twitter from "../../assets/socialIcon/twitter.png";
import Linkedin from "../../assets/socialIcon/linkedin.png";
import Whatsapp from "../../assets/socialIcon/whatsapp.png";
import Button from "../button/Button";
import DotBlob from "../common/DotBlob";
import GlowBlob from "../common/GlowBlob";

const avatars = [Abater1, Abater2, Abater3];

export default function Banner() {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <div className="relative flex justify-center">
      <div className="y-6 md:py-8 lg:py-16 2xl:py-[100px] mx-4 sm:mx-6 md:mx-12 lg:mx-16 2xl:mx-[100px] max-w-[1920px] relative mb-40 md:mb-20">
        <DotBlob bottom="100px" left="70px" />
        <DotBlob top="50px" right="150px" />
        <GlowBlob top="119px" left="591px" />
        {/* Absolute border lines */}
        <div className="hidden md:block absolute lg:mb-6 2xl:mb-12 left-6/12 top-0 bottom-1/12 w-px border-[#E3E3E3] border-r border-dashed"></div>
        <div className="hidden md:block pl-0 lg:mb-6 2xl:mb-12 absolute bottom-1/12 left-0 right-0 h-px border-[#E3E3E3] border-b border-dashed w-1/2"></div>
        <div className="hidden md:block absolute lg:mb-6 2xl:mb-12 left-[67px] lg:left-[47px] 2xl:left-16 top-0 bottom-1/12 w-px border-[#E3E3E3] border-l border-dashed"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 2xl:gap-[60px]  items-stretch">
          <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-12 2xl:gap-20 h-full">
            {/* Social Icons - Mobile এ top এ horizontal */}
            <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-4 order-1 lg:order-none">
              <div className="flex flex-row lg:flex-col gap-4 lg:gap-2.5">
                <img
                  src={Facebook}
                  alt="Facebook"
                  className="w-6 h-6 lg:w-auto lg:h-auto"
                />
                <img
                  src={Instagram}
                  alt="Instagram"
                  className="w-6 h-6 lg:w-auto lg:h-auto"
                />
                <img
                  src={Twitter}
                  alt="Twitter"
                  className="w-6 h-6 lg:w-auto lg:h-auto"
                />
                <img
                  src={Linkedin}
                  alt="Linkedin"
                  className="w-6 h-6 lg:w-auto lg:h-auto"
                />
                <img
                  src={Whatsapp}
                  alt="Whatsapp"
                  className="w-6 h-6 lg:w-auto lg:h-auto"
                />
              </div>
              <div className="h-px w-20 lg:w-px lg:h-28 bg-gray-300"></div>
              <h6 className="font-medium text-[#B6BCC6] text-xs lg:text-sm tracking-widest">
                <span className="lg:hidden">Follow Us</span>
                <span
                  className="hidden lg:block"
                  style={{
                    writingMode: "vertical-rl",
                    textOrientation: "sideways",
                    transform: "rotate(180deg)",
                    letterSpacing: "0.3em",
                  }}
                >
                  Follow Us
                </span>
              </h6>
            </div>

            {/* Content */}
            <div className="order-2 lg:order-none">
              <div className="flex items-center gap-2.5">
                <span className="w-[11px] h-[11px] bg-primary rounded-full" />
                <span className="text-[11px] md:text-[13px] text-slate-800 uppercase">
                  A Glimpse of Our Expertise
                </span>
              </div>
              <h1 className="text-secondary text-3xl md:text-4xl lg:text-5xl 2xl:text-[50px] mt-4 leading-tight">
                Next-Gen <span className="font-semibold">Business </span>
                <br className="hidden md:block" />
                <span className="text-primary font-semibold">
                  Consulting for Modern Leaders
                </span>
              </h1>
              <p className="my-6 md:my-8 lg:my-10 text-[#5F758C] text-sm md:text-base">
                We are a results-driven digital agency dedicated to helping
                brands grow in today's fast-changing world.
              </p>
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 md:gap-6 2xl:gap-[27px]">
                <Button title="Discover More" />
                <div
                  onClick={() => setOpenVideo(true)}
                  className="flex items-center gap-4 cursor-pointer"
                >
                  <img
                    src={Video}
                    alt="Video"
                    className="w-8 h-8 md:w-auto md:h-auto"
                  />
                  <h2 className="font-medium text-sm md:text-base">
                    How It's Work
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Banner Image */}
          <div className="relative order-3 lg:order-none ">
            <div className="grid grid-cols-12">
              <div className="col-span-6 h-[300px] md:h-[400px] lg:h-[420px]">
                <img
                  src={BannerImage1}
                  alt="Banner"
                  className="w-full h-full object-cover"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 100% 92%, 0 100%)",
                  }}
                />
              </div>
              <div className="col-span-2 h-full">
                <img
                  src={BannerImage2}
                  alt="Banner"
                  className="w-full h-full object-cover"
                  style={{
                    clipPath: "polygon(0 0, 100% 15%, 100% 100%, 0 92%)",
                  }}
                />
              </div>
              <div className="col-span-4 h-full">
                <img
                  src={BannerImage3}
                  alt="Banner"
                  className="w-full h-full object-cover"
                  style={{
                    clipPath:
                      "polygon(100% 0, 100% 0, 100% 100%, 0 100%, 0 15%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="ml-0 lg:ml-[67px]  2xl:ml-24 relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 2xl:gap-[60px]">
          <div className=" absolute mt-20 md:mt-8 lg:mt-4 flex items-center justify-between  order-2 md:order-1 ">
            <div>
              <h4 className="font-medium text-gray-400 text-sm md:text-base">
                Our Review
              </h4>
            </div>
            <div className="flex-1 h-px bg-gray-300 mx-4 md:mx-6"></div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-4">
                {avatars.map((src, index) => (
                  <img
                    key={index}
                    className={`w-10 h-10 md:w-[50px] md:h-[50px] rounded-full border-2 border-white object-cover 
                        ${
                          index === 2 ? "z-30" : index === 1 ? "z-20" : "z-10"
                        }`}
                    src={src}
                    alt={`Client Avatar ${index + 1}`}
                  />
                ))}
                <div className="w-10 h-10 md:w-[50px] md:h-[50px] rounded-full bg-primary border-2 border-white flex items-center justify-center z-40 -ml-2">
                  <span className="text-xs md:text-sm font-bold text-gray-800">
                    35K+
                  </span>
                </div>
                <p className="font-medium ml-7 text-[#19324D]">
                  More then 35K <br /> clients reviews
                </p>
              </div>
            </div>
          </div>
          <div
            className="absolute -top-12 md:-mt-16 lg:-mt-0  2xl:-top-12 xl:-top-12 right-1/2 translate-x-1/2 md:right-1/4 md:translate-x-1/2 lg:right-3/8 bg-white py-4 px-5 md:py-5 md:px-7 2xl:py-[30px] 2xl:px-[37px] shadow-lg max-w-[180px] md:max-w-[200px] 2xl:max-w-[220px] order-1 md:order-2"
            style={{
              transform: "perspective(1200px) rotateX(3deg) rotateY(18deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <span className="text-2xl md:text-3xl 2xl:text-5xl font-bold">
              15
            </span>
            <span className="text-xs md:text-sm 2xl:text-base">
              Years of <br /> working Experience
            </span>
          </div>
        </div>
        {/* ================= MODAL ================= */}
        {openVideo && (
          <div
            className="fixed inset-0 md:items-start lg:items-start md:pt-36 lg:pt-36  bg-black/70 flex items-center justify-center z-50"
            onClick={() => setOpenVideo(false)}
          >
            <div
              className="bg-white rounded-lg w-[90%] md:w-[80%] lg:w-[800px] p-4 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setOpenVideo(false)}
                className="absolute -top-3 -right-3 bg-black text-white w-8 h-8 rounded-full cursor-pointer"
              >
                ✕
              </button>

              {/* YouTube Video */}
              <div className="aspect-video">
                <iframe
                  className="w-full h-full rounded-md"
                  src="https://www.youtube.com/embed/vquNo3S5eYI"
                  title="YouTube video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
