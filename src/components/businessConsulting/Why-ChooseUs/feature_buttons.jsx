import { useState } from "react";
import FeatureAboutUs from "./featureAboutUs";
import FeatureBgImg1 from "../../../assets/businessConsulting/image/feature-bg.png";
import FeatureBgImg2 from "../../../assets/businessConsulting/image/feature/F2.png";
import FeatureBgImg3 from "../../../assets/businessConsulting/image/feature/F3.jpg";

// Data Array
const featureData = [
  {
    id: "feature",
    label: "Feature",
    image: FeatureBgImg1,
    title: "Features Coverage For Every Aspect Of Your Life",
    subtitle:
      "Whether you are a business owner, a landlord, or a property owner, Falcon Insurance is able to help to protect you and your assets from the worst possible eventualities.And because the team at Falcon insurance are so experienced and are fully trained, they will find the right cover for you.They will never try to sell you an insurance policy you do not need or will not cover you and they will make sure your insurance policy covers you completely in the event of something happening.Giving you the peace of mind that you are being protected by a professional company that puts your best interests first.",
    subItem: [
      "Flexible payment options",
      "24/7 Support Available",
      "Fast documentation process",
      "Friendly customer management",
      "Highly trusted service globally",
    ],
  },
  {
    id: "terms",
    label: "Terms of Service",
    image: FeatureBgImg2,
    title: "Terms of Service Title",
    subtitle: "Terms of Service description goes here...",
    subItem: [
      "Clear and transparent policies",
      "Customer-friendly cancellation rules",
      "No hidden fees or charges",
      "Compliance with all legal standards",
      "Regular updates on policy changes",
    ],
  },
  {
    id: "process",
    label: "Fast & Easy Process",
    image: FeatureBgImg3,
    title: "Fast & Easy Process Title",
    subtitle: "Fast & Easy Process description goes here...",
    subItem: [
      "Quick online quote generation",
      "Easy document submission",
      "Instant approval notifications",
      "Seamless payment integration",
      "Rapid claim settlement",
    ],
  },
];

export default function Feature_Buttons() {
  const [activeTab, setActiveTab] = useState("feature");
  const activeData = featureData.find((item) => item.id === activeTab);

  return (
    <>
      <div className="border border-[#e3e3e3] border-dashed">
        <div className="grid md:grid-cols-3 text-center text-[#19324D] text-base md:text-lg">
          {featureData.map((tab, index) => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                py-6 md:py-8 
                border border-transparent 
                ${index < featureData.length - 1 ? "border-r-[#e3e3e3]" : ""} 
                ${
                  activeTab === tab.id
                    ? "border-b-[#e3e3e3] md:border-b-transparent font-semibold"
                    : "border-b-[#e3e3e3]"
                }
                border-dashed 
                cursor-pointer 
                tracking-wide 
                hover:font-semibold
                transition-all duration-300
              `}
            >
              {tab.label}
            </div>
          ))}
        </div>
        {/* AboutUs */}
        <FeatureAboutUs data={activeData} />
      </div>
    </>
  );
}
