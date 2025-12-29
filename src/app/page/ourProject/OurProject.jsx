import React from "react";
import PageBanner from "../../../components/common/PageBanner";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import Testimonial from "../../../components/shared/Testimonial";
import ContactUs from "../../../components/shared/ContactUs";
import LatestWork from "../../../components/project/LatestWork";

export default function OurProject() {
  return (
    <div>
      <PageBanner
        title="Our Project"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Blog Details"]}
      />
      <LatestWork />
      <NotSureWhereStart />
      <Testimonial />
      <ContactUs />
    </div>
  );
}
