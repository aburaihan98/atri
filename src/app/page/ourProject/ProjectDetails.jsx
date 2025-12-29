import React from "react";
import PageBanner from "../../../components/common/PageBanner";
import ProjectDetailsContent from "../../../components/project/ProjectDetailsContent";

export default function ProjectDetails() {
  return (
    <div className="">
      <div className="">
        <PageBanner
          title="Project Details"
          description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
          currentPage={["Project Details"]}
        />
      </div>
      <ProjectDetailsContent />
    </div>
  );
}
