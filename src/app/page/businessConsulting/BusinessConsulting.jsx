import DreamersAndDoers from "../../../components/businessConsulting/DreamersAndDoers";
import OurCoreStrengths from "../../../components/businessConsulting/OurCoreStrengths";
import Highlight from "../../../components/businessConsulting/Highlight";
import bgImages from "../../../assets/businessConsulting/image/bgImage.png";
import ServiceIntro from "../../../components/businessConsulting/ServiceIntro";
import LatestWork from "../../../components/businessConsulting/LatestWork";
import News from "../../../components/businessConsulting/News";
import Our_Expertise from "../../../components/businessConsulting/Expertise-Section/Our_Expertise";
import FeatureSection from "../../../components/businessConsulting/Why-ChooseUs/feature";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import OurTeam from "../../../components/businessConsulting/OurTeam";
import MarqueeBanner from "../../../components/shared/MarqueeBanner";
import Banner from "../../../components/businessConsulting/Banner";
import ContactUs from "../../../components/shared/ContactUs";
import AboutAtri from "../../../components/businessConsulting/AboutAtri/AboutAtri";
import Testimonial from "../../../components/businessConsulting/Testimonial";
import YourGrowYourPlan from "../../../components/businessConsulting/YourGrowYourPlan";
import OurLatestNewsBlog from "../../../components/businessConsulting/OurLatestNewsBlog";

export default function BusinessConsulting() {
  return (
    <>
      <Banner />
      <OurCoreStrengths />
      <DreamersAndDoers bgImage={bgImages} noBorder={true} />
      <AboutAtri />
      <ServiceIntro />
      <LatestWork />
      <News />
      <Our_Expertise />
      <FeatureSection />
      <NotSureWhereStart />
      <Testimonial />
      <YourGrowYourPlan
        cardBorder="border border-dashed border-[#DDDDDB]"
        priceBorder="border-b border-dashed border-[#DDDDDB]"
      />
      <OurLatestNewsBlog
        bgColor=""
        cardBorder="border border-dashed border-[#DDDDDB]"
      />
      <OurTeam />
      <MarqueeBanner />
      <ContactUs />
    </>
  );
}
