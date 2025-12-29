import SecondaryButton from "../button/SecondaryButton";
import ArrowLeftImg from "../../assets/marketingAgency/icon/arrow-left.png";
import ArrowRightImg from "../../assets/marketingAgency/icon/arrow-right.png";
import img1 from "../../assets/marketingAgency/images/lates-work/img-1.jpg";
import img2 from "../../assets/marketingAgency/images/lates-work/img-2.png";
import img3 from "../../assets/marketingAgency/images/lates-work/img-3.png";
import img4 from "../../assets/marketingAgency/images/lates-work/img-4.png";
import img5 from "../../assets/marketingAgency/images/lates-work/img-5.jpg";
import img6 from "../../assets/marketingAgency/images/lates-work/img-6.jpg";
import img7 from "../../assets/marketingAgency/images/lates-work/img-7.jpg";
import upRightArrow from "../../assets/marketingAgency/icon/up-right-arrow3.png";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const portfolioItems = [
  {
    id: 1,
    image: img1,
    title: "Analytics & Marketing Intelligence",
    category: "Marketing Strategy",
  },
  {
    id: 2,
    image: img2,
    title: "Digital Campaign Management",
    category: "Digital Marketing",
  },
  {
    id: 3,
    image: img3,
    title: "Brand Development",
    category: "Branding",
  },
  {
    id: 4,
    image: img4,
    title: "Creative Solutions",
    category: "Design",
  },
  {
    id: 5,
    image: img5,
    title: "Industry Insights & Thought Leadership",
    category: "Expert Opinions",
  },
  {
    id: 6,
    image: img6,
    title: "Strategic Vision & Market Perspective",
    category: "Perspective",
  },
  {
    id: 7,
    image: img7,
    title: "Engaging Social Media Campaigns",
    category: "Social Media",
  },
];

export function LatestWork() {
  const swiperRef = useRef(null);

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  return (
    <section className="Container relative bg-white overflow-hidden">
      <div className="">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-10 lg:mb-12">
          <div>
            {/* Badge */}
            <div className="mb-6 md:mb-8 lg:mb-[30px]">
              <SecondaryButton title="LATEST WORK" />
            </div>

            {/* Heading */}
            <h2 className="text-2xl md:text-3xl lg:text-[40px] text-[#0f1c35] leading-tight">
              Our Latest Work: Where Strategy
              <br className=" hidden md:block" />
              Meets Success
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2 mt-6 md:mt-0">
            <button
              onClick={handlePrev}
              className="hover:bg-primary rounded-full p-2 border flex items-center justify-center cursor-pointer"
            >
              <img
                className="w-5 h-5 md:w-6 md:h-6"
                src={ArrowLeftImg}
                alt="Previous"
              />
            </button>
            <button
              onClick={handleNext}
              className=" hover:bg-primary rounded-full p-2 border flex items-center justify-center cursor-pointer"
            >
              <img
                className="w-5 h-5 md:w-6 md:h-6"
                src={ArrowRightImg}
                alt="Next"
              />
            </button>
          </div>
        </div>
        {/* Portfolio Grid */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="portfolio-swiper"
        >
          {portfolioItems.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="relative flex-shrink-0 h-[300px] md:h-[380px] lg:h-[464px] overflow-hidden group cursor-pointer">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 
                  bg-[linear-gradient(26.33deg,rgba(25,50,77,1),rgba(58,116,179,0)_64%)]
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-300"
                ></div>

                {/* Content on Hover */}
                <div className=" flex items-end absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div>
                    <h3 className="text-white text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{item.category}</p>
                  </div>
                  <div>
                    <img
                      src={upRightArrow}
                      alt="Arrow"
                      className="w-6 h-6 md:w-8 md:h-8"
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
