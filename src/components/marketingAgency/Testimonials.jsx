import SecondaryButton from "../button/SecondaryButton";
import Button from "../button/Button";
import Quote from "../../assets/marketingAgency/icon/Quote.png";
import T1 from "../../assets/marketingAgency/images/testimonials/T1.png";
import T2 from "../../assets/marketingAgency/images/testimonials/T2.png";
import T3 from "../../assets/marketingAgency/images/testimonials/T3.png";
import T4 from "../../assets/marketingAgency/images/testimonials/T4.png";
import { useState, useRef, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    image: T1,
    text: "Their team completely transformed our online presence. From a fresh website to data-driven marketing, we've seen a 40% increase in leads. Highly recommend their strategic approach!",
    name: "James Carter",
    position: "CEO, TechVentures",
    column: 1,
  },
  {
    id: 2,
    image: T2,
    text: "We saw incredible results within just three months with the digital marketing strategies. Our social media engagement tripled, and the ROI was outstanding!",
    name: "Sarah Mitchell",
    position: "Marketing Director",
    column: 1,
  },
  {
    id: 3,
    image: T3,
    text: "Their team completely transformed our online presence. From a fresh website to data-driven marketing, we've seen a 40% increase in leads. Highly recommend their strategic approach!",
    name: "Jennifer Bell",
    position: "Founder, StartupHub",
    column: 2,
  },
  {
    id: 4,
    image: T4,
    text: "The team was incredibly responsive and delivered beyond our expectations. Our conversion rates have never been better!",
    name: "Michael Ross",
    position: "COO, InnovateCo",
    column: 2,
  },
];

export function Testimonials() {
  const [scrollCount, setScrollCount] = useState(0);
  const sectionRef = useRef(null);
  const lastScrollTime = useRef(0);
  const scrollDebounce = 400;
  const hasCompletedCycle = useRef(false);

  const rotatedTestimonials = [
    ...testimonials.slice(scrollCount % testimonials.length),
    ...testimonials.slice(0, scrollCount % testimonials.length),
  ];

  useEffect(() => {
    const handleWheel = (e) => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const navbarHeight = 96;
      const isInView = rect.top <= 100 && rect.bottom >= window.innerHeight / 2;

      if (!isInView) {
        hasCompletedCycle.current = false;
        return;
      }

      if (rect.top < navbarHeight && rect.top > navbarHeight - 10) {
        window.scrollTo({
          top: window.scrollY + (rect.top - navbarHeight),
          behavior: "auto",
        });
      }

      const now = Date.now();
      if (now - lastScrollTime.current < scrollDebounce) {
        e.preventDefault();
        return;
      }

      if (e.deltaY > 0) {
        if (scrollCount >= testimonials.length && hasCompletedCycle.current) {
          return;
        }

        e.preventDefault();
        setScrollCount((prev) => prev + 1);
        lastScrollTime.current = now;

        if (scrollCount + 1 >= testimonials.length) {
          hasCompletedCycle.current = true;
        }
      } else if (e.deltaY < 0) {
        if (scrollCount > 0) {
          e.preventDefault();
          setScrollCount((prev) => prev - 1);
          lastScrollTime.current = now;
          hasCompletedCycle.current = false;
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [scrollCount]);

  return (
    <section ref={sectionRef} className="Container relative bg-gray-100">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 2xl:gap-20">
          <div className="order-2 lg:order-1">
            <div className="space-y-6">
              {rotatedTestimonials.map((testimonial, index) => (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="bg-white px-[30px] py-11 transition-all duration-500"
                  style={{
                    opacity: index === 0 ? 1 : 0.6,
                    transform: index === 0 ? "scale(1)" : "scale(0.95)",
                  }}
                >
                  <div className="mb-[40px]">
                    <img
                      src={Quote}
                      alt="Quote Icon"
                      className="w-3.5 h-[25px]"
                    />
                  </div>
                  <p className="text-gray-600 text-[24px] leading-relaxed mb-[30px]">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-[18px]">
                    <div className="w-[50px] h-[50px] rounded-full bg-gray-300 overflow-hidden">
                      <img
                        src={testimonial?.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[#0f1c35] text-[24px] mb-[15px]">
                        {testimonial.name}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {testimonial.position}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 flex flex-col items-start">
            <div className="mb-[30px]">
              <SecondaryButton title="Testimonial" />
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-[40px] text-[#0f1c35] leading-tight mb-10">
              See Why Our Customers
              <br />
              Keep Coming Back
            </h2>
            <p className="text-gray-500 mb-[50px]">
              Our clients are at the heart of everything we do. Their feedback
              drives us to deliver smarter strategies and exceptional results.
              Here's what businesses like yours have to say about working with
              our team.
            </p>

            <Button title="Explore More" />
          </div>
        </div>
      </div>
    </section>
  );
}
