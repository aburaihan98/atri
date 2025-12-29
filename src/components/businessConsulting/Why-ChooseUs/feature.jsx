import Button from "../../button/Button";
import TopHeading from "../Top_Heading";
import Feature_Buttons from "./feature_buttons";

export default function FeatureSection() {
  return (
    <section className="bg-[#fefff9] relative overflow-hidden">
      {/* TOP HEADING */}
      <div className="Container">
        <div className="flex justify-between flex-col lg:flex-row gap-6 b-6 md:mb-8 lg:mb-12 2xl:mb-[60px]">
          <TopHeading
            title="Why Choose Us"
            heading="More Than an Agency "
            highlight={
              <>
                {" "}
                — We&apos;re <br /> Your Growth Partner.
              </>
            }
            paragraph={
              <>
                We combine experience, strategy, and innovation to deliver
                measurable results for every client With a commitment to
                excellence and transparency, we make your success our top
                priority.
              </>
            }
          />
          <div className="flex  items-center">
            <Button title="Read More" />
          </div>
        </div>
        <Feature_Buttons />
      </div>
    </section>
  );
}
