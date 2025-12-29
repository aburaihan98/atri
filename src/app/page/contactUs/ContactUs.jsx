import React from "react";
import ContactUsBanner from "../../../components/contactUs/ContactUsBanner";
import Contact from "../../../components/contactUs/Contact";
import PageBanner from "../../../components/common/PageBanner";

export default function ContactUsPage() {
  return (
    <div>
      {/* <ContactUsBanner /> */}
      <PageBanner
        title="Contact Us"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Contact"]}
      />
      <Contact />
    </div>
  );
}
