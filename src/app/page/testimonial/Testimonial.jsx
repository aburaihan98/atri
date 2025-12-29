import PageBanner from "../../../components/common/PageBanner";
import ContactUs from "../../../components/shared/ContactUs";
import { Testimonials } from "../../../components/testimonials/Testimonials";

export default function TestimonialPage() {
  return (
    <div>
      <PageBanner
        title="Our Testimonial"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Testimonial"]}
      />
      <Testimonials />
      <ContactUs />
    </div>
  );
}
