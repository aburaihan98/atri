import SecondaryButton from "../button/SecondaryButton";
import { Link } from "react-router-dom";
import ServiceIcon from "../../assets/marketingAgency/icon/serviceIcon.png";
import upRightArrow from "../../assets/marketingAgency/icon/up-right-arrow.png";
import upRightArrow2 from "../../assets/marketingAgency/icon/up-right-arrow2.png";
import Button from "../button/Button";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import CircleBlob from "../common/CircleBlob";
import DotBlob from "../common/DotBlob";

const services = [
  {
    title: "Search Engine Optimization",
    description:
      "Improve visibility and rankings, organic traffic tailored to you.",
  },
  {
    title: "Marketing Strategy & Consulting",
    description:
      "Improve visibility and rankings, organic traffic tailored to you.",
  },
  {
    title: "Performance Marketing",
    description:
      "Improve visibility and rankings, organic traffic tailored to you.",
  },
  {
    title: "Search Engine Optimization",
    description:
      "Improve visibility and rankings, organic traffic tailored to you.",
  },
  {
    title: "Marketing Strategy & Consulting",
    description:
      "Improve visibility and rankings, organic traffic tailored to you.",
  },
];

export function Services() {
  return (
    <section className="Container relative bg-[#f5f5f5] py-12 md:py-16 lg:py-20 overflow-hidden relative">
      <DotBlob top="283px" right="183px" />
      <CircleBlob top="302px" left="192px" zIndex="80" />
      {/* Header */}
      <div className="flex justify-center mb-6 md:mb-8 lg:mb-10">
        <SecondaryButton title="Our Services" />
      </div>

      <h2 className="text-2xl md:text-3xl lg:text-[40px] text-[#0a1628] text-center mb-12 lg:mb-[60px] leading-tight">
        Empowering Businesses
        <br />
        Through Insight and Innovation
      </h2>

      {/* Slider */}
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        centeredSlides
        spaceBetween={5}
        loop
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        className="service-slider"
      >
        {services.map((service, index) => (
          <SwiperSlide key={index}>
            <div className="service-card">
              {/* Icon */}
              <div className="icon-wrap h-[204px] py-[30px] px-5 bg-[#F5F5F5] rounded-full">
                <img
                  className="w-[42px] h-auto"
                  src={ServiceIcon}
                  alt="Service Icon"
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-[24px] font-normal text-[#19324D] mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-500 mb-6">{service.description}</p>

                <Link className="explore-more inline-flex items-center gap-1 font-semibold underline">
                  Explore More
                  <img
                    className="icon-default"
                    src={upRightArrow}
                    alt="up Right Arrow"
                  />
                  <img
                    className="icon-active"
                    src={upRightArrow2}
                    alt="up yellow Right Arrow"
                  />
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Button */}
      <div className="flex justify-center mt-6 md:mt-10 lg:mt-[50px]">
        <Button title="Discover More" />
      </div>

      {/* ===== Custom 3D Styles ===== */}
      <style>{`
        .service-slider {
          perspective: 1400px;
        }

        /* Center card */
        .swiper-slide-active .service-card {
          transform: rotateY(0deg) scale(1.08);
          background: #ffffff;
          z-index: 20;
        }

        .swiper-slide-active .icon-wrap {
          background: #c4ee18;
        }

        .swiper-slide-active .explore-more {
          color: #c4ee18;
        }

        /* Default state */
        .explore-more .icon-active {
          display: none;
        }

        /* Center (active) slide */
        .swiper-slide-active .explore-more .icon-default {
          display: none;
        }

        .swiper-slide-active .explore-more .icon-active {
          display: inline-block;
        }

      .service-card {
        width: 360px;
        min-height: 286px;
        background: #ffffff;
        padding: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 20px;
        transition: all 0.6s ease;
      }

        /* Left card */
        .swiper-slide-prev .service-card {
          transform-origin: right center;
          transform: rotateY(18deg) translateY(-10px) scale(0.95);
          opacity: 0.7;
          z-index: 10;
        }

        /* Right card */
        .swiper-slide-next .service-card {
          transform-origin: left center;
          transform: rotateY(-18deg) translateY(-10px) scale(0.95);
          opacity: 0.7;
          z-index: 10;
        }

        /* Mobile fallback */
        @media (max-width: 1024px) {
          .service-card {
            width: 100%;
            transform: none !important;
            opacity: 1 !important;
          }
        }

        @media (max-width: 1024px) {
          .service-card {
            padding: 20px;
          }
        }

        @media (max-width: 640px) {
          .service-card {
            padding: 16px;
          }
        }

      `}</style>
    </section>
  );
}
