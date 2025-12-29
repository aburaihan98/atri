import React from "react";
import BannerImage from "../../../assets/marketingAgency/images/banner/banner.jpeg";
import { Services } from "../../../components/marketingAgency/Services";
import { AboutUs } from "../../../components/marketingAgency/AboutUs";
import { Stats } from "../../../components/marketingAgency/Stats";
import { WhyChoose } from "../../../components/marketingAgency/WhyChoose";
import ContactUs from "../../../components/shared/ContactUs";
import TopBar from "../../../components/marketingAgency/TopBar";
import NavBar from "../../../components/marketingAgency/NavBar";
import { Banner } from "../../../components/marketingAgency/Banner";
import Faq from "../../../components/shared/Faq";
import { Testimonials } from "../../../components/marketingAgency/Testimonials";
import NewsBlog from "../../../components/marketingAgency/NewsBlog";
import { Features } from "../../../components/marketingAgency/Features";
import { LatestWork } from "../../../components/marketingAgency/LatestWork";
import { TeamMember } from "../../../components/marketingAgency/TeamMember";
import YourGrowYourPlan from "../../../components/marketingAgency/YourGrowYourPlan";

export default function MarketingAgency() {
  return (
    <div className="max-w-[1920px] mx-auto">
      <TopBar />
      <div
        className="relative"
        style={{
          backgroundImage: `url(${BannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Content */}
        <div className="relative z-10">
          {/* Navbar with darker overlay */}
          <div className="fixed top-[56px] md:top-[72px] lg:top-[60px] left-0 right-0 z-50">
            <div
              className="absolute inset-0 z-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(25, 50, 77, 0.98) 0%, rgba(25, 50, 77, 0.85) 50%, rgba(25, 50, 77, 0.5) 100%)",
              }}
            />
            <div className="relative z-10">
              <NavBar />
            </div>
          </div>
          <div className="mt-[42px] md:mt-[70px] lg:mt-[37px]">
            <Banner />
          </div>
        </div>
      </div>
      <Services />
      <AboutUs />
      <Stats />
      <LatestWork />
      <WhyChoose />
      <Faq />
      <Features />
      <YourGrowYourPlan />
      <NewsBlog />
      <TeamMember bgColor="white" />
      <Testimonials />
      <ContactUs />
    </div>
  );
}
