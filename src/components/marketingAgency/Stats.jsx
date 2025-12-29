import { Link } from "react-router-dom";
import UpRightArrow from "../../assets/marketingAgency/icon/up-right-arrow3.png";
import UpRightArrow2 from "../../assets/marketingAgency/icon/up-right-arrow2.png";
import CountUp from "react-countup";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    id: 1,
    title: "Cover Marketing",
    value: 85,
    suffix: "%",
  },
  {
    id: 2,
    title: "Client Review",
    value: 98,
    suffix: "%",
  },
];

export function Stats() {
  const sectionRef = useRef(null);
  const [view, setView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="Container relative bg-[#0a2528] relative overflow-hidden"
    >
      <div className="">
        <div className=" grid grid-cols-12  md:gap-10 lg:gap-12">
          {/* Stats */}
          <div className="col-span-12 md:col-span-4 w-full flex items-center justify-between gap-8 md:gap-12 lg:gap-16 xl:gap-[134px]">
            {stats.map((item) => (
              <div key={item?.id} className="text-center">
                <div className="text-4xl md:text-4xl lg:text-6xl font-bold text-white">
                  <CountUp start={0} end={view ? item.value : 0} duration={3} />
                  {item.suffix}
                </div>
                <div className="text-gray-400 mt-2 text-sm">{item.title}</div>
              </div>
            ))}
          </div>

          <div className="hidden md:flex col-span-1 justify-center">
            <div className="w-px h-32 md:h-40 lg:h-48 bg-primary"></div>
          </div>

          {/* Description */}
          <div className="col-span-12 md:col-span-7">
            <p className="text-gray-300 text-sm leading-relaxed mb-6 md:mb-9">
              We're a full-service digital marketing agency helping brands
              adapt, evolve, and thrive in the modern marketplace. Our team uses
              data insights, cutting-edge tools, and creative strategy to build
              impactful campaigns that drive engagement, growth, and long-term
              success.
            </p>
            <Link
              to="/"
              className=" group inline-flex items-center gap-2.5 text-white  font-semibold border-b border-white pb-0.5 hover:text-[#c5f82a] hover:border-[#c5f82a] transition-colors"
            >
              Explore More
              <div className="relative w-5 h-5 md:w-6 md:h-6 ">
                <img
                  className="absolute inset-0 block group-hover:hidden"
                  src={UpRightArrow}
                  alt="Arrow"
                />
                <img
                  className="absolute inset-0 hidden group-hover:block"
                  src={UpRightArrow2}
                  alt="Arrow Hover"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
