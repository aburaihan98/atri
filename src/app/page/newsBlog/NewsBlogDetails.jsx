import React from "react";
import PageBanner from "../../../components/common/PageBanner";
import NewsBlogDetailsContent from "../../../components/blog/NewsBlogDetailsContent";

export default function NewsBlogDetails() {
  return (
    <div>
      <PageBanner
        title="Blog Details"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Blog","Blog Details"]}
      />
      <NewsBlogDetailsContent />
    </div>
  );
}
