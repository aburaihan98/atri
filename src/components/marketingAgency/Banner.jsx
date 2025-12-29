import { useState } from "react";
import AL from "../../assets/marketingAgency/icon/AL.png";
import AR from "../../assets/marketingAgency/icon/AR.png";
import Button from "../button/Button";
import VI from "../../assets/marketingAgency/icon/VI.png";
import facebook from "../../assets/marketingAgency/icon/facebook.png";
import instagram from "../../assets/marketingAgency/icon/instagram.png";
import twitter from "../../assets/marketingAgency/icon/twitter.png";
import linkedin from "../../assets/marketingAgency/icon/linkedin.png";
import whatsapp from "../../assets/marketingAgency/icon/whatsapp.png";
import Star from "../../assets/marketingAgency/icon/Star.png";
import SmallStar from "../../assets/marketingAgency/icon/SmallStar.png";
import BannerImage from "../../assets/marketingAgency/images/banner/banner.jpeg";
import CircleBlob from "../common/CircleBlob";

export function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openVideo, setOpenVideo] = useState(false);

  const slides = [
    {
      subtitle: "STAND OUT, STAY AHEAD",
      title: "Crafting Growth for the Bold and the Brave",
      description:
        "We help businesses thrive in the digital era through smart marketing solutions that deliver measurable impact.",
      image: BannerImage,
    },
    {
      subtitle: "INNOVATION MEETS EXCELLENCE",
      title: "Transform Your Digital Presence",
      description:
        "Elevate your brand with cutting-edge strategies and creative solutions.",
      image:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80",
    },
    {
      subtitle: "YOUR SUCCESS, OUR MISSION",
      title: "Empowering Brands to Lead",
      description:
        "Partner with us to unlock growth and achieve remarkable results.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&q=80",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="relative transition-all duration-700 ease-in-out overflow-hidden -mt-[100px]"
      style={{
        backgroundImage: `url(${slides[currentSlide].image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <CircleBlob bottom="321px" left="537px" zIndex="50" />
      <div className="mt-[100px]">
        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(25, 50, 77, 0.95) 0%, rgba(25, 50, 77, 0.7) 50%, rgba(25, 50, 77, 0.3) 100%)",
          }}
        />

        <section className="relative overflow-hidden z-10 px-4 md:px-8 lg:px-16 xl:px-24 pt-16 md:pt-20 pb-24 md:pb-32">
          {/* Main Content */}
          <div className="relative z-10 flex flex-col justify-center">
            <div className="max-w-2xl">
              {/* Subtitle */}
              <button
                className="py-2 md:py-3 px-4 md:px-5 rounded-[8px] text-white uppercase tracking-widest text-xs md:text-sm font-medium mb-4 sm:mb-5 lg:mb-7"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(25,50,77,1), rgba(25,50,77,0.6) 70%, rgba(25,50,77,0) 100%)",
                }}
              >
                {slides[currentSlide].subtitle}
              </button>

              {/* Main Headline */}
              <h1 className="max-w-full sm:max-w-[600px] lg:max-w-[737px] text-3xl sm:text-4xl md:text-5xl lg:text-[65px] text-white leading-tight mb-6 sm:mb-8 lg:mb-10">
                {slides[currentSlide].title}
              </h1>

              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base lg:text-[20px] mb-6 sm:mb-8 lg:mb-[50px]">
                We help businesses thrive in the digital era through smart
                marketing solutions that deliver measurable impact.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 md:gap-4 mb-8 md:mb-12">
                <Button title="Discover More" />
                <Button bg="#19324D" text="white" title="Contact Us" />
              </div>
            </div>

            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              className="absolute -left-16 -md:left-4 -lg:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white/30 flex items-center justify-center text-white hover:bg-[#c5f82a] hover:border-[#c5f82a] hover:text-[#0d1b2a] transition-all cursor-pointer"
            >
              <img src={AL} alt="Arrow left" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              className="absolute -right-16 -md:right-4 -lg:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white/30 flex items-center justify-center text-white hover:bg-[#c5f82a] hover:border-[#c5f82a] hover:text-[#0d1b2a] transition-all cursor-pointer"
            >
              <img src={AR} alt="Arrow right" />
            </button>

            {/* Play Button - Right Side with Dots Pattern */}
            <div className="absolute right-12 lg:right-60 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center">
              {/* Dots Pattern */}
              <div className=" relative grid grid-cols-5 gap-4">
                {[...Array(25)].map((_, i) => (
                  <div
                    key={i}
                    className=" w-1.5 h-1.5 rounded-full bg-white/30"
                  />
                ))}
              </div>
              {/* Play Button */}
              <button
                onClick={() => setOpenVideo(true)}
                className=" cursor-pointer -translate-y-4/5 translate-x-4/5 w-14 h-14 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-[#c5f82a]/30"
              >
                <img src={VI} alt="Play Icon" className="w-11 h-11" />
              </button>
            </div>
          </div>
          {/* Bottom Section - Social Icons & Trustpilot */}
          <div className=" flex items-center justify-between flex-col md:flex-row gap-6 md:gap-0">
            {/* Left: Social Icons */}
            <div className="flex items-center gap-2 md:gap-3">
              <img
                className="w-[30px] h-[30px]"
                src={facebook}
                alt="Facebook"
              />
              <img className="w-[30px] h-[30px]" src={twitter} alt="Twitter" />
              <img
                className="w-[30px] h-[30px]"
                src={instagram}
                alt="Instagram"
              />
              <img
                className="w-[30px] h-[30px]"
                src={linkedin}
                alt="LinkedIn"
              />
              <img
                className="w-[30px] h-[30px]"
                src={whatsapp}
                alt="WhatsApp"
              />
            </div>

            {/* Right: Trustpilot */}
            <div className="flex flex-col items-center gap-4 lg:gap-9 md:mr-24 lg:mr-[212px]">
              <div className="flex items-end  justify-between gap-6 md:gap-8 lg:gap-12">
                <div className="flex items-center gap-[5px]">
                  <img
                    className="w-10 h-10 md:w-12 md:h-12 lg:w-[53px] lg:h-[53px]"
                    src={Star}
                    alt="Star"
                  />
                  <span className="text-white text-xs md:text-sm lg:text-xl">
                    Trustpilot
                  </span>
                </div>

                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-4 h-4 lg:w-6 lg:h-6 bg-primary flex items-center justify-center gap-1"
                    >
                      <img
                        src={SmallStar}
                        alt="Star"
                        className="w-3 h-3 md:w-4 md:h-4"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between w-full">
                <div className="text-white">
                  <span className="text-base md:text-lg lg:text-2xl">
                    4.8/5
                  </span>
                </div>
                <div className=" flex-1 h-px mx-2.5 bg-[#FFFFFF]"></div>
                <div className="text-white hidden sm:block">
                  <span className="text-sm lg:text-base">1000+ Reviews</span>
                </div>
              </div>
            </div>
          </div>
        </section>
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
  );
}
