import { AboutUsAboutUs } from "../../../components/aboutBanner/AboutAboutUs";
import PageBanner from "../../../components/common/PageBanner";
import GlimpseOurExpertise from "../../../components/digitalAgency/GlimpseOurExpertise";
import ContactUs from "../../../components/shared/ContactUs";
import Faq from "../../../components/shared/Faq";
import MarqueeBanner from "../../../components/shared/MarqueeBanner";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import Testimonial from "../../../components/shared/Testimonial";
import WhyChooseUs from "../../../components/shared/WhyChooseUs";

export default function AboutUs() {
  return (
    <div>
      <PageBanner
        title="About US"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["About Us"]}
      />
      <AboutUsAboutUs />
      <NotSureWhereStart />
      <WhyChooseUs />
      <GlimpseOurExpertise />
      <MarqueeBanner />
      <Testimonial bgColor="#F5F5F5" />
      <Faq />
      <ContactUs />
    </div>
  );
}
