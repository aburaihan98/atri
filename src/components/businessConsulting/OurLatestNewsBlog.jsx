import Button from "../button/Button";
import BlogPostForDigitalAgency from "../digitalAgency/BlogPostForDigitalAgency";
import DotBlob from "../common/DotBlob";
import TopHeading from "../businessConsulting/Top_Heading";
import CircleBlob from "../common/CircleBlob";

export default function OurLatestNewsBlog({ bgColor = "#FAFAFA", cardBorder }) {
  return (
    <section
      className="Container relative z-0"
      style={{ backgroundColor: bgColor }}
    >
      <DotBlob bottom="180px" right="100px" />
      <CircleBlob top="10%" left="60%" />
      <div className="">
        <div className="flex justify-between flex-col lg:flex-row gap-6 b-6 md:mb-8 lg:mb-12 2xl:mb-[60px]">
          <TopHeading
            title="our latest news & blog"
            heading="Explore the Latest in Design,"
            highlight={
              <>
                <br className=" hidden lg:block" /> Tech & Strategy
              </>
            }
            paragraph={
              <>
                Our team is a group of seasoned professionals dedicated to
                helping <br className=" hidden lg:block" /> businesses grow,
                adapt, and lead with confidence.
              </>
            }
          />
          <div className="flex  items-center">
            <Button title="View More" />
          </div>
        </div>

        <div className="">
          <BlogPostForDigitalAgency cardBorder={cardBorder} />
        </div>
      </div>
    </section>
  );
}
