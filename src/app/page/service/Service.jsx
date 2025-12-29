import OurService from "../../../components/shared/OurService";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import WhyChooseUs from "../../../components/shared/WhyChooseUs";
import GlimpseOurExpertise from "../../../components/digitalAgency/GlimpseOurExpertise";
import Testimonial from "../../../components/shared/Testimonial";
import PageBanner from "../../../components/common/PageBanner";

export default function Service() {
  return (
    <div>
      <PageBanner
        title="About Us"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["About Us"]}
      />
      <OurService bgColor="#FAFAFA" />
      <NotSureWhereStart />
      <WhyChooseUs />
      <GlimpseOurExpertise />
      <Testimonial />
    </div>
  );
}
