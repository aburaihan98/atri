import Button from "../../button/Button";
import bgImg from "../../../assets/businessConsulting/image/service/bg-pattern.png";
import TopHeading from "./../Top_Heading";
import Counter from "./counter";
import DotBlob from "../../common/DotBlob";
import CircleBlob from "../../common/CircleBlob";
import GlowBlob from "../../common/GlowBlob";

export default function Our_Expertise() {
  return (
    <section className="bg-[#FAFAFA] relative overflow-hidden font-geist">
      <DotBlob top="360px" left="50px" />
      <CircleBlob bottom="150px" right="50px" zIndex="10" />
      <GlowBlob top="74px" left="50px" zIndex="10" />
      <div className="Container">
        {/* TOP HEADING */}
        <div className="flex justify-between flex-col lg:flex-row gap-6 b-6 md:mb-8 lg:mb-12 2xl:mb-[60px]">
          <TopHeading
            title="A Glimpse of Our Expertise"
            heading="Numbers That Define "
            highlight={
              <>
                Our Journey <br /> end the Impact We Create{" "}
              </>
            }
            paragraph={
              <>
                We designed to help entrepreneurs, leaders, and decision-makers
                navigate <br className=" hidden lg:block" /> challenges, seize
                opportunities, and drive sustainable growth with confidence.
              </>
            }
          />
          <div className="flex  items-center">
            <Button title="Call Us Now" />
          </div>
        </div>
        <Counter />
      </div>
    </section>
  );
}
