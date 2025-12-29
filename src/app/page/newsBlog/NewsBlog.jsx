import React from "react";
import PageBanner from "../../../components/common/PageBanner";
import NewsBlog from "../../../components/blog/NewsBlog";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import Faq from "../../../components/shared/Faq";
import Testimonial from "../../../components/shared/Testimonial";
import ContactUs from "../../../components/shared/ContactUs";

export default function NewsBlogPage() {
  return (
    <div>
      <PageBanner
        title="Our News & Blog"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Blog"]}
      />
      <NewsBlog />
      <NotSureWhereStart />
      <Faq />
      <Testimonial />
      <ContactUs />
    </div>
  );
}
