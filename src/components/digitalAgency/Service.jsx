import React from "react";
import S1 from "../../assets/digitalAgency/icons/service/S1.png";
import S2 from "../../assets/digitalAgency/icons/service/S2.png";
import S3 from "../../assets/digitalAgency/icons/service/S3.png";
import S4 from "../../assets/digitalAgency/icons/service/S4.png";
import ServiceCard from "../card/ServiceCard";
import GlowBlob from "../common/GlowBlob";

const serviceData = [
  {
    id: 1,
    icon: S1,
    title: "Full-Service Digital Solutions",
    description:
      "From branding to web design, development, and marketing of your digital presence.",
  },
  {
    id: 2,
    icon: S2,
    title: "Custom Web Development",
    description:
      "From branding to web design, development, and marketing of your digital presence.",
  },
  {
    id: 3,
    icon: S3,
    title: "Reliable Support & Maintenance",
    description:
      "From branding to web design, development, and marketing of your digital presence.",
  },
  {
    id: 4,
    icon: S4,
    title: "Data-Driven Strategy",
    description:
      "From branding to web design, development, and marketing  of your digital presence.",
  },
];

export default function Service() {
  return (
    <div className="bg-[#F5F5F5]">
      <div className="Container relative">
        {/* First Blob - Top Left */}
        <GlowBlob
          // Mobile
          top="5%"
          left="10%"
          // Tablet
          mdTop="7%"
          mdLeft="15%"
          // Laptop
          lgTop="8%"
          lgLeft="22%"
          // Desktop (2xl)
          xxlTop="10%"
          xxlLeft="25%"
        />

        {/* Second Blob - Bottom Right */}
        <GlowBlob
          // Mobile
          bottom="2%"
          right="5%"
          // Tablet
          mdBottom="3%"
          mdRight="8%"
          // Laptop
          lgBottom="0%"
          lgRight="4%"
          // Desktop (2xl)
          xxlBottom="4%"
          xxlRight="5%"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-4 lg:gap-4 2xl:gap-6 place-items-center">
          {serviceData?.map((item) => (
            <ServiceCard key={item?.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
