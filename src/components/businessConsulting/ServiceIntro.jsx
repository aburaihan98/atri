import Button from "../button/Button";
import serviceIntorImage from "../../assets/businessConsulting/image/service-intro.png";
import Service1 from "../../assets/businessConsulting/icon/our-service/Service1.png";
import Service2 from "../../assets/businessConsulting/icon/our-service/service4.png";
import Service3 from "../../assets/businessConsulting/icon/our-service/service9.png";
import Service4 from "../../assets/businessConsulting/icon/our-service/service7.png";
import Service5 from "../../assets/businessConsulting/icon/our-service/service8.png";
import leftArrow from "../../assets/businessConsulting/icon/our-service/left-arrow.png";
import upArrow from "../../assets/businessConsulting/icon/our-service/up-arrow.png";
import TopHeading from "./Top_Heading";
import CircleBlob from "../common/CircleBlob";
import DotBlob from "../common/DotBlob";

export default function ServiceIntro() {
  const services = [
    {
      title: "Human Resource",
      desc: "Build stronger teams through smart recruitment, talent development, and retention strategies.",
      icon: Service1,
    },
    {
      title: "Business Strategy",
      desc: "Build a clear roadmap for growth with data-driven strategies tailored to your goals.",
      icon: Service2,
    },
    {
      title: "Financial Consulting",
      desc: "Optimize financial performance with expert budgeting, forecasting, and investment advice.",
      icon: Service3,
    },
    {
      title: "Startup Consulting",
      desc: "From idea validation to funding strategy — we help startups grow smart and fast.",
      icon: Service4,
    },
    {
      title: "Digital Transformation",
      desc: "Integrate modern technology to enhance business performance and customer engagement.",
      icon: Service5,
    },
  ];

  return (
    <section className="bg-[#fafafa] Container relative overflow-hidden">
      <DotBlob bottom="210px" left="50px" />
      <CircleBlob bottom="160px" right="50px" zIndex="10" />
      {/* Top Heading */}
      <div className="">
        <div className="flex justify-between flex-col lg:flex-row gap-6 mb-6 md:mb-8 lg:mb-12 2xl:mb-[60px]">
          <TopHeading
            title="OUR SERVICES"
            heading={
              <>
                Empowering Businesses <br /> Through{" "}
              </>
            }
            highlight={<> Insight and Innovation </>}
            paragraph={
              <>
                We blend innovation with practical strategy to create meaningful
                solutions that adapt to your needs, and unlock new opportunities
                for success
              </>
            }
          />
          <div className="flex  items-center">
            <Button title="Read More" />
          </div>
        </div>
      </div>
      {/* card list and image */}
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-10 border border-dashed border-[#e3e3e3] ">
        {/* LEFT SIDE LIST */}
        <div className=" border border-transparent lg:border-r-[#e3e3e3] border-dashed ">
          {/* LEFT SIDE */}
          <div className="">
            {services.map((item, idx) => (
              <div
                key={idx}
                className={`bg-[#fafafa] py-4 md:py-6 lg:md:py-10 pr-4 md:pr-8  flex items-start gap-4 transition cursor-pointer group border border-transparent border-b-[#e3e3e3] border-dashed last:border-none `}
              >
                {/* IMAGE  Icon */}
                <div className=" pl-4 md:pl-6">
                  <img
                    src={item.icon}
                    className="w-8 h-8 md:w-10 md:h-10 object-cover"
                    alt={item.title}
                  />
                </div>
                {/* Title + Desc */}
                <div className="flex-1">
                  <h3
                    className={`text-xl md:text-2xl lg:text-3xl font-semibold ${
                      item.active ? "text-[#C4EE18]" : "text-[#19324D]"
                    } group-hover:text-[#C4EE18]`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                </div>

                <span className="text-xl relative group">
                  {/* Default Image */}
                  <img
                    src={item.active ? leftArrow : upArrow}
                    className="w-6 h-6 transition-opacity duration-200 
                      opacity-100 group-hover:opacity-0"
                    alt="Default Arrow"
                  />

                  {/* Hover Image */}
                  <img
                    src={leftArrow}
                    className="w-6 h-6 transition-opacity duration-200 
                      absolute top-0 left-0 opacity-0 group-hover:opacity-100"
                    alt="Hover Arrow"
                  />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-[#fafafa] p-4 lg:p-6 flex flex-col lg:mt-10">
          <img
            src={serviceIntorImage}
            alt="Business Strategy"
            className="w-full h-[300px] md:h-[300px] lg:h-[550px] object-cover"
          />

          <p className="text-gray-600 mt-4 text-sm leading-relaxed">
            Our strategy consultants help you define a clear vision and develop
            actionable plans that drive measurable results. We analyze your
            business model and identify growth opportunities.
          </p>

          <div className="mt-5">
            <Button title=" Explore More" />
          </div>

          {/* Indicator dot */}
          <div className="mt-6">
            <span className="block w-3 h-3 bg-[#C4EE18 ] rounded-full"></span>
          </div>
        </div>
      </div>
    </section>
  );
}
