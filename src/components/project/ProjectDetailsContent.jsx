import React from "react";
import Phone from "../../assets/contact-us/phone.png";
import Email from "../../assets/contact-us/email.png";
import Location from "../../assets/contact-us/location.png";
import ProjectDetail1 from "../../assets/project-details/project-details-1.png";
import ProjectDetail2 from "../../assets/project-details/project-details-2.png";
import CheckMark from "../../assets/common/check-mark.png";

const projectInfo = {
  client: "AtomGree",
  startDate: "18 Jan 2026",
  endDate: "13 Mar 2026",
  owner: "Private",
  category: "Digital Agency",
  website: "www.atomgree.com",
};

const projectChallenges = [
  {
    id: 1,
    description:
      "The challenge of any project isn’t just about solving problems—it's about navigating uncertainty, making smart decisions, and staying focused on the goal.",
  },
  {
    id: 2,
    description:
      "Projects often face challenges due to unclear objectives, communication gaps, or technical limitations.",
  },
  {
    id: 3,
    description:
      "The challenge of a project is what makes the journey meaningful. Each obstacle tests creativity, resilience, and determination—and overcoming them leads to stronger results and greater confidence.",
  },
];

export default function ProjectDetailsContent() {
  return (
    <div className="bg-[#FAFAFA] relative">
      <div className="Container grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className=" col-span-12  lg:col-span-5 ">
          <div className="bg-white py-[50px] px-[30px]">
            <h3 className="text-2xl md:text-3xl lg:text-[40px] text-[#19324D]  mb-8 md:mb-12 lg:mb-[60px]">
              Project Information
            </h3>
            <div className="text-[#19324D] space-y-6 md:space-y-8 lg:space-y-10 ">
              {Object.entries(projectInfo).map(([key, value]) => (
                <div className="flex items-center justify-between pb-5 border-b-[1px] border-[#5F758C]">
                  <span>{key}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 mb-2 md:mt-10 md:mb-4 lg:mt-[60px] lg:mb-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 text-base sm:text-lg flex-shrink-0 flex items-center justify-center bg-[#C4EE18] rounded-full text-[#19324D]">
                <img src={Phone} alt="Phone" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Call Us
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#19324D]">
                  012 4657 999
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-3 sm:pt-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 text-base sm:text-lg flex-shrink-0 flex items-center justify-center bg-[#C4EE18] rounded-full text-[#19324D]">
                <img src={Email} alt="Email" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Email On
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#19324D]">
                  info@atridemo.com
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-3 sm:pt-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 text-base sm:text-lg flex-shrink-0 flex items-center justify-center bg-[#C4EE18] rounded-full text-[#19324D]">
                <img src={Location} alt="Location" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Visit Us
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#19324D]">
                  115 North 6th St, New York, NY 10027 USA
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 text-[#19324D]">
          <div className="h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] mb-6 sm:mb-8 md:mb-10 lg:mb-[50px]">
            <img
              className="w-full h-full"
              src={ProjectDetail1}
              alt="Project Detail image"
            />
          </div>
          <h2 className="font-medium text-2xl md:text-3xl lg:text-[40px] mb-4 md:mb-6 lg:mb--[30px] text-[#000000]">
            Transforming Ideas Into Reality
          </h2>
          <p className="mb-4 md:mb-6 lg:mb-[30px]">
            Our branding service focuses on creating a strong, memorable
            identity that reflects who you are and what you stand for. From logo
            design to complete visual systems, we craft brands that build trust,
            stand out in the market, and leave a lasting impression on your
            audience.
          </p>
          <p className="mb-4 md:mb-6 lg:mb-[30px]">
            We don’t just design logos — we build brand experiences. Our team
            blends strategy, creativity, and storytelling to shape a unique
            identity that connects emotionally with your customers and elevates
            your brand above the competition. A powerful brand is more than
            visuals — it’s a feeling. Our branding service helps you discover
            your voice, define your personality, and create a cohesive identity
            that inspires loyalty and drives meaningful engagement. Our branding
            service is crafted for businesses that want to make a bold,
            luxurious statement. We develop refined identities with precision,
            clarity, and elegance — ensuring your brand feels premium,
            professional, and unforgettable across every touchpoint.
          </p>
          <p className="mb-8 md:mb-12 lg:mb-[60px]">
            Great branding starts with strategy. We dive deep into your market,
            audience, and goals to build a brand identity that not only looks
            stunning but also drives recognition, trust, and long-term business
            growth. We make branding easy. Our team creates clear, modern, and
            visually appealing identities that represent your business in the
            best way possible. From colors and fonts to messaging and logo
            design, we deliver a complete brand that’s ready to shine.
          </p>
          <div className=" h-[250px] sm:h-[300px] md:h-[350px] lg:h-[416px] mb-4 sm:mb-6 md:mb-8 lg:mb-10">
            <img
              className="w-full h-full"
              src={ProjectDetail2}
              alt="Project Detail image"
            />
          </div>
          <p className="mb-8 md:mb-12 lg:mb-[60px]">
            Great branding starts with strategy. We dive deep into your market,
            audience, and goals to build a brand identity that not only looks
            stunning but also drives recognition, trust, and long-term business
            growth. We make branding easy. Our team creates clear, modern, and
            visually appealing identities that represent your business in the
            best way possible. From colors and fonts to messaging and logo
            design, we deliver a complete brand that’s ready to shine.
          </p>
          <h2 className="font-medium text-2xl md:text-3xl lg:text-[40px] mb-6 md:mb-8 lg:mb-10 text-[#000000]">
            The Challenge of Project
          </h2>
          <div className="space-y-4">
            {projectChallenges.map((item) => (
              <div key={item.id} className="flex items-start gap-[14px]">
                <div className="flex-shrink-0 mt-1">
                  <img src={CheckMark} alt="Check Mark icon" />
                </div>
                <p className="">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
