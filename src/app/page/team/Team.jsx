import React from "react";
import PageBanner from "../../../components/common/PageBanner";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";
import Testimonial from "../../../components/shared/Testimonial";
import ContactUs from "../../../components/shared/ContactUs";
import { OurTeamMember } from "../../../components/team/OurTeamMember";

export default function TeamPage() {
  return (
    <div>
      <PageBanner
        title="Our Team"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Team"]}
      />
      <OurTeamMember />
      <NotSureWhereStart />
      <Testimonial />
      <ContactUs />
    </div>
  );
}
