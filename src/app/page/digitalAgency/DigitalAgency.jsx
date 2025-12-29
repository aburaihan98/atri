import Banner from "../../../components/digitalAgency/Banner";
import Service from "../../../components/digitalAgency/Service";
import DreamersAndDoers from "../../../components/digitalAgency/DreamersAndDoers";
import AboutUs from "../../../components/digitalAgency/AboutUs";
import OurService from "../../../components/shared/OurService";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import GlimpseOurExpertise from "../../../components/digitalAgency/GlimpseOurExpertise";
import WhyChooseUs from "../../../components/shared/WhyChooseUs";
import MarqueeBanner from "../../../components/shared/MarqueeBanner";
import YourGrowYourPlan from "../../../components/shared/YourGrowYourPlan";
import OurLatestNewsBlog from "../../../components/shared/OurLatestNewsBlog";
import Testimonial from "../../../components/shared/Testimonial";
import ContactUs from "../../../components/shared/ContactUs";
import LatestWork from "../../../components/digitalAgency/LatestWork";

export default function DigitalAgency() {
  return (
    <div className="relative ">
      <div className="relative z-10">
        <Banner />
        <Service />
        <DreamersAndDoers />
        <AboutUs />
        <OurService />
        <NotSureWhereStart />
        <GlimpseOurExpertise />
        <WhyChooseUs />
        <LatestWork />
        <MarqueeBanner />
        <YourGrowYourPlan />
        <Testimonial bgColor="bg-white" />
        <OurLatestNewsBlog />
        <ContactUs />
      </div>
    </div>
  );
}
