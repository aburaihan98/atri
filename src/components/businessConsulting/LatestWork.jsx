import TopHeading from "./Top_Heading";
import img1 from "../../assets/businessConsulting/image/service/img-1.png";
import img2 from "../../assets/businessConsulting/image/service/img-2.png";
import img3 from "../../assets/businessConsulting/image/service/img-3.png";
import img4 from "../../assets/businessConsulting/image/service/img-4.png";
import img5 from "../../assets/businessConsulting/image/service/img-5.png";
import img6 from "../../assets/businessConsulting/image/service/img-6.png";
import Button from "../button/Button";
import DotBlob from "../common/DotBlob";
import CircleBlob from "../common/CircleBlob";
import GlowBlob from "../common/GlowBlob";

const services = [
  {
    title: "Global Expansion Strategy",
    desc: "We analyze your logistics network, identify bottlenecks, and implement cost-effective solutions that enhance reliability and performance.",
    img: img1,
  },
  {
    title: "Business Model Innovation",
    desc: "We analyze your logistics network, identify bottlenecks, and implement cost-effective solutions that enhance reliability and performance.",
    img: img4,
  },
  {
    title: "Sustainability & ESG",
    desc: "We analyze your logistics network, identify bottlenecks, and implement cost-effective solutions that enhance reliability and performance.",
    img: img2,
  },
  {
    title: "Change Management",
    desc: "We analyze your logistics network, identify bottlenecks, and implement cost-effective solutions that enhance reliability and performance.",
    img: img5,
  },
  {
    title: "Performance Improvement",
    desc: "We analyze your logistics network, identify bottlenecks, and implement cost-effective solutions that enhance reliability and performance.",
    img: img3,
  },
  {
    title: "Logistics Optimization",
    desc: "We analyze your logistics network, identify bottlenecks, and implement cost-effective solutions that enhance reliability and performance.",
    img: img6,
  },
];

export default function LatestWork() {
  return (
    <section className="bg-[#fafafa] Container relative overflow-hidden">
      <DotBlob bottom="100px" right="50px" />
      <CircleBlob top="607px" left="0" zIndex="10" />
      <GlowBlob top="248px" right="400px" zIndex="10" />
      {/* add relative here */}
      <div className=" relative">
        {/* TOP HEADING */}
        <div className="">
          <div className="flex justify-between flex-col lg:flex-row gap-6 b-6 md:mb-8 lg:mb-12 2xl:mb-[60px]">
            <TopHeading
              title="our latest work"
              heading="Transforming Businesses "
              highlight={
                <>
                  {" "}
                  With <br /> Powerful Digital Solutions{" "}
                </>
              }
              paragraph={
                <>
                  We blend innovation with practical strategy to create
                  meaningful solutions that adapt to your needs, and unlock new
                  opportunities for success
                </>
              }
            />
            <div className="flex items-center">
              <Button title="View All Work" />
            </div>
          </div>
        </div>

        {/* CARD GRID */}
        <div className="grid lg:grid-cols-2 gap-4 md:gap-6 mt-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="border border-[#e3e3e3] border-dashed bg-[#fefff9] p-6"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <div className="flex-1">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-48 sm:h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-medium mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {service.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
