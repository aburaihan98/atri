import { useState, useRef, useEffect } from "react";
import T1 from "../../assets/digitalAgency/icons/testimonial/T1.png";
import Abater1 from "../../assets/digitalAgency/icons/testimonial/Abater1.png";
import Abater2 from "../../assets/digitalAgency/icons/testimonial/Abater2.png";
import Abater3 from "../../assets/digitalAgency/icons/testimonial/Abater3.png";
import { AnimatePresence, motion } from "framer-motion";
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);
  const lastScrollTime = useRef(0);
  const scrollDebounce = 400;

  const currentTestimonial = testimonials[currentIndex];

  useEffect(() => {
    const handleWheel = (e) => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const isInView = rect.top <= 100 && rect.bottom >= window.innerHeight / 2;

      if (!isInView) return;

      const now = Date.now();
      if (now - lastScrollTime.current < scrollDebounce) {
        e.preventDefault();
        return;
      }

      // Scrolling down
      if (e.deltaY > 0) {
        if (currentIndex < testimonials.length - 1) {
          e.preventDefault();
          setCurrentIndex((prev) => prev + 1);
          lastScrollTime.current = now;
        }
      }
      // Scrolling up
      else if (e.deltaY < 0) {
        if (currentIndex > 0) {
          e.preventDefault();
          setCurrentIndex((prev) => prev - 1);
          lastScrollTime.current = now;
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [currentIndex]);

  return (
    <section
      ref={sectionRef}
      className="Container relative"
      style={{
        backgroundColor: bgColor,
      }}
    >
      <CircleBlob bottom="83px" right="50px" zIndex="10" />
      <GlowBlob bottom="221px" left="600px" zIndex="10" />
      {/* Decorative lime element at top center */}
      <div className="max-w-4xl mx-auto relative px-4 sm:px-6">
        {/* Dot Indicators - Left side vertical */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                index === currentIndex
                  ? "h-8 w-2 bg-primary"
                  : "h-2 w-2 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
        <div className="ml-7 md:ml-10 lg:ml-[52px] 2xl:ml-[65px]">
          <div className="flex mb-3.5 md:mb-[21px] lg:mb-7 2xl:mb-[35px]">
            <img src={T1} alt="Customer Review " />
          </div>
          {/* Testimonial content */}
          <div className="text-left overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              >
                {/* Quote */}
                <blockquote className="text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] mb-4 md:mb-6 lg:mb-8 2xl:mb-10 text-slate-800 font-medium ">
                  "{currentTestimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    className="w-14 h-14 sm:w-12 sm:h-12 rounded-full object-cover"
                  />
                  <div className="text-center sm:text-left">
                    <p className="text-slate-800 font-semibold text-lg sm:text-[20px]">
                      {currentTestimonial.name}
                    </p>
                    <p className="text-slate-500 text-xs sm:text-sm">
                      {currentTestimonial.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
