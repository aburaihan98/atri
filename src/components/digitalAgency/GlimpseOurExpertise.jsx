import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import SectionHeader from "../common/SectionHeader";
import CircleBlob from "../common/CircleBlob";
import DottedBackground from "../common/DottedBackground";

const stats = [
  {
    id: 1,
    title: "Website Launched",
    value: 28,
    suffix: "+",
    description: "Helping brands make their mark online",
  },
  {
    id: 2,
    title: "Total Project",
    value: 1.3,
    suffix: "K",
    description: "Helping brands make their mark online",
  },
  {
    id: 3,
    title: "Client Satisfaction",
    value: 98,
    suffix: "%",
    description: "Helping brands make their mark online",
  },
  {
    id: 4,
    title: "Year Running",
    value: 17,
    suffix: "+",
    description: "Helping brands make their mark online",
  },
];

export default function GlimpseOurExpertise() {
  const [view, setView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <section className="Container relative">
      <CircleBlob bottom="20%" right="9%" zIndex="10" />
      <DottedBackground />
      <div className="">
        <SectionHeader
          label="A Glimpse of Our Expertise"
          lightTitle="Numbers That Define"
          boldTitle="Our Journey"
          breakTitle="and the Impact We Create"
          buttonText="Call Us Now"
        />

        {/* Services Grid */}
        <div
          ref={sectionRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-6"
        >
          {stats?.map((service) => (
            <div key={service.title} className="">
              <div className="flex items-center gap-1">
                <p className="text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl text-[#19324D] font-bold mb-2">
                  {view && (
                    <CountUp end={service.value} duration={3} decimals={1} />
                  )}
                </p>
                <p className="text-lg md:text-xl lg:text-2xl 2xl:text-3xl text-[#19324D] font-bold">
                  {service.suffix}
                </p>
              </div>
              <h6 className=" text-lg sm:text-xl text-[#19324D] font-medium mb-3">
                {service.title}
              </h6>
              <p className="text-sm sm:text-base text-[#5F758C]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
