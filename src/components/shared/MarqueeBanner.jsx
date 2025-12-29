import React from "react";

const services = [
  "Development",
  "Business Consulting",
  "Website Design",
  "Brand Strategy",
  "Social Media",
  "Digital Marketing",
  "UI/UX Design",
  "Photography",
];

export default function MarqueeBanner({ transparent = false }) {
  return (
    <section className="max-w-[1920px] mx-auto relative">
      <div
        className={`w-full py-[30px] md:py-12 lg:py-[62px] 2xl:py-[76px] overflow-hidden ${
          transparent ? "bg-transparent" : "bg-[#002827]"
        }`}
      >
        <div className="flex gap-4 md:gap-6 lg:gap-7 2xl:gap-9 animate-marquee whitespace-nowrap">
          {[...services, ...services].map((service, index) => (
            <div
              key={index}
              className="flex items-center gap-3 md:gap-4 lg:gap-5 2xl:gap-6"
            >
              <span className="text-white text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] font-semibold">
                {service}
              </span>
              <span className="text-primary text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px]">
                ✳
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
