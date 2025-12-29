import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import T1 from "../../assets/digitalAgency/icons/testimonial/T1.png";
import Abater1 from "../../assets/digitalAgency/icons/testimonial/Abater1.png";
import Abater2 from "../../assets/digitalAgency/icons/testimonial/Abater2.png";
import Abater3 from "../../assets/digitalAgency/icons/testimonial/Abater3.png";
import A1 from "../../assets/shared/up-right-arrow1.png";
import A2 from "../../assets/shared/up-right-arrow2.png";
import CircleBlob from "../common/CircleBlob";
import GlowBlob from "../common/GlowBlob";

const testimonials = [
  {
    quote:
      "Their team completely transformed our online presence. From design to development, everything was seamless and results-driven. We finally have a website that truly reflects our brand identity.",
    name: "James Carter",
    title: "CEO at NovaTech",
    avatar: Abater1,
  },
  {
    quote:
      "Working with this team was an absolute pleasure. They understood our vision from day one and delivered beyond our expectations. Highly recommend their services!",
    name: "Sarah Mitchell",
    title: "Founder at DesignHub",
    avatar: Abater2,
  },
  {
    quote:
      "The attention to detail and commitment to excellence is unmatched. Our conversion rates have increased by 150% since launching the new website.",
    name: "Michael Chen",
    title: "CTO at StartupX",
    avatar: Abater3,
  },
];

export default function Testimonial({ bgColor }) {
  return (
    <section
      className="Container relative"
      style={{ backgroundColor: bgColor }}
    >
      <CircleBlob bottom="83px" right="50px" zIndex="10" />
      <GlowBlob bottom="141px" left="500px" zIndex="10" />

      {/* Top Icon */}
      <div className="flex justify-center mb-[14px] md:mb-[21px] lg:mb-[28px] 2xl:mb-[35px]">
        <img src={T1} alt="Customer Review" />
      </div>

      <div className="max-w-4xl mx-auto relative px-4 sm:px-6">
        {/* Custom Navigation Buttons */}
        <button className="testimonial-prev absolute left-0 sm:left-4 lg:left-0 -translate-x-0 sm:-translate-x-4 lg:-translate-x-20 w-10 h-10 sm:w-12 sm:h-12 lg:w-[50px] lg:h-[50px] z-10 top-1/2 -translate-y-1/2 rounded-full border-2 border-slate-300 hover:bg-primary hover:border-primary flex items-center justify-center transition-all cursor-pointer">
          <img src={A2} className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button className="testimonial-next absolute right-0 sm:right-4 lg:right-0 translate-x-0 sm:translate-x-4 lg:translate-x-20 w-10 h-10 sm:w-12 sm:h-12 lg:w-[50px] lg:h-[50px] z-10 top-1/2 -translate-y-1/2 rounded-full border-2 border-slate-300 hover:bg-primary hover:border-primary flex items-center justify-center transition-all cursor-pointer ">
          <img src={A1} className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Navigation]}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".testimonial-next",
            prevEl: ".testimonial-prev",
          }}
          speed={700}
          className="text-center px-4 sm:px-8 lg:px-20"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <blockquote className="md:max-w-xl lg:max-w-4xl mx-auto text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] mb-6 md:mb-8 lg:mb-10 2xl:mb-12 text-slate-800 font-medium leading-relaxed">
                "{item.quote}"
              </blockquote>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-14 h-14 sm:w-12 sm:h-12 rounded-full object-cover"
                />
                <div className="text-center sm:text-left">
                  <p className="text-[#19324D] font-semibold text-lg sm:text-[20px]">
                    {item.name}
                  </p>
                  <p className="text-[#5F758C] text-xs sm:text-sm">
                    {item.title}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
