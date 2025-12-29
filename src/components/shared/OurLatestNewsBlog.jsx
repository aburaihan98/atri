import React from "react";
import BlogPost from "../card/BlogPost";
import Button from "../button/Button";
import BlogPostForDigitalAgency from "../digitalAgency/BlogPostForDigitalAgency";
import DotBlob from "../common/DotBlob";
import TopHeading from "../businessConsulting/Top_Heading";
import SectionHeader from "../common/SectionHeader";
import CircleBlob from "../common/CircleBlob";

export default function OurLatestNewsBlog({ bgColor = "#FAFAFA" }) {
  return (
    <section
      className="Container relative z-0"
      style={{ backgroundColor: bgColor }}
    >
      <DotBlob bottom="180px" right="100px" />
      <CircleBlob top="10%" left="60%" />
      <div className="">
        <SectionHeader
          label="our latest news & blog"
          lightTitle="Explore the Latest"
          boldTitle="in Design,"
          breakTitle="Tech & Strategy"
          buttonText="View More"
        />

        <div className="">
          <BlogPostForDigitalAgency />
        </div>
      </div>
    </section>
  );
}
