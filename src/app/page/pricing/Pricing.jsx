import React from "react";
import PageBanner from "../../../components/common/PageBanner";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import Faq from "../../../components/shared/Faq";
import Testimonial from "../../../components/shared/Testimonial";
import ContactUs from "../../../components/shared/ContactUs";
import YourGrowYourPlan from "../../../components/pricing/YourGrowYourPlan";

export default function Pricing() {
  return (
    <div>
      <PageBanner
        title="Our Pricing Plan"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Pricing"]}
      />
      <YourGrowYourPlan />
      <NotSureWhereStart />
      <Faq />
      <Testimonial />
      <ContactUs />
    </div>
  );
}
