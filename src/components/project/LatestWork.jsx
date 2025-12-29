import React from "react";

import Button from "../button/Button";
import T1 from "../../assets/digitalAgency/image//LatestWor/T1.png";
import T2 from "../../assets/digitalAgency/image//LatestWor/T2.png";
import T3 from "../../assets/digitalAgency/image//LatestWor/T3.png";
import T4 from "../../assets/digitalAgency/image//LatestWor/T4.png";
import T5 from "../../assets/digitalAgency/image//LatestWor/T5.png";
import T6 from "../../assets/digitalAgency/image//LatestWor/T6.png";
import LatestWorkCard from "../card/LatestWorkCard";
import PageTopHeader from "../common/PageTopHeader";
import DotBlob from "../common/DotBlob";

const LatestWorkData = [
  {
    id: 1,
    image: T1,
    title: "Innovation in Action",
    description:
      "Powering innovation with cutting-edge creativity, we transform platforms",
  },
  {
    id: 2,
    image: T2,
    title: "Showcase of Our Work",
    description:
      "We help you scale by offering a robust marketing and sales platform",
  },
  {
    id: 3,
    image: T3,
    title: "Featured Case Studies",
    description:
      "Platform innovation is delivering system availability and time-to-market",
  },
  {
    id: 4,
    image: T4,
    title: "Transforming Ideas Into Reality",
    description:
      "Discover what we are delivering with our commerce and loyalty platforms",
  },
  {
    id: 5,
    image: T5,
    title: "Our Portfolio",
    description:
      "Platform innovation is driving high-speed, instantly updated platforms",
  },
  {
    id: 6,
    image: T6,
    title: "Creative Highlights",
    description:
      "Platform innovation is offering a user-centric, unified platform",
  },
];
export default function LatestWork() {
  return (
    <section className="bg-[#FAFAFA] relative">
      <div className="absolute pointer-events-none inset-0  bg-[radial-gradient(#d9d9d9_2px,transparent_2px)] bg-[size:60px_60px] opacity-40"></div>
      <DotBlob bottom="500px" right="32px" />
      {/* Dotted Background Pattern */}
      <div className="absolute bg-[radial-gradient(#d9d9d9_1px,transparent_1px)] bg-[size:20px_20px] opacity-40"></div>
      <div className="Container">
        <div className="">
          <div className=" mb-10 sm:mb-12 lg:mb-[60px]">
            <PageTopHeader
              label="our latest work"
              titleLight="Transforming Businesses "
              titleBold1="With"
              titleBold2="Powerful Digital Solutions"
              description="You are a startup looking to launch with impact or an established brand aiming to scale, our packages are designed to deliver creativity"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
            {LatestWorkData?.map((work) => (
              <LatestWorkCard key={work.id} work={work} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
