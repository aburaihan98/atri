import React from "react";
import PageBanner from "../../../components/common/PageBanner";
import FaqImage from "../../../assets/faq/question-mark.jpg";
import Faq from "../../../components/shared/Faq";

export default function FAQ() {
  return (
    <div>
      <PageBanner
        title="Frequently Ask Question"
        description="Our FAQ section is designed to answer the most common questions our users have. Whether you’re exploring our services, need support, or want to learn more about how Atri works, you’ll find clear and helpful information here."
        currentPage={["FAQ"]}
        image={FaqImage}
        imageAlt="Faq Image"
      />
      <Faq />
    </div>
  );
}
