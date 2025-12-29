import { Phone } from "lucide-react"; // icon library (optional)
import handsomeBusiness from "../../../assets/businessConsulting/image/handsome-businessman.png";
import TopHeading from "../Top_Heading";
import Button from "../../button/Button";
import heroIcon from "../../../assets/businessConsulting/icon/heroIcons.png";
import CircleBlob from "../../common/CircleBlob";
import { motion } from "framer-motion";

export default function AboutAtri() {
  return (
    <section className="w-full relative bg-[#f8f9fa]">
      <CircleBlob top="83px" left="100px" zIndex="10" />
      <CircleBlob bottom="83px" right="100px" zIndex="10" />
      <div className="Container max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-8 md:gap-12 lg:gap-16 2xl:gap-20">
        {/* LEFT IMAGE AREA */}
        <div className="relative flex justify-center items-center order-1 lg:order-none">
          <img
            src={handsomeBusiness}
            alt="business-man"
            className="w-full h-auto object-cover"
          />

          {/* Call Us Box */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="hidden  absolute -top-4 -right-6  md:-top-12 -md:-right-4 lg:top-1/2 lg:right-0 bg-white shadow-lg px-4 py-3 lg:flex items-center gap-3 rounded-[4px]"
          >
            <span className=" p-2 rounded-full">
              <Phone size={18} className="text-[#19324D]" />
            </span>
            <div className="text-sm ">
              <p className="font-semibold text-[#B6BCC6] text-xs md:text-sm">
                Call Us
              </p>
              <p>012 4657 999</p>
            </div>
          </motion.div>

          {/* Specialist Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-[200px] md:w-[220px] lg:w-[248px] bottom-4 left-4 lg:bottom-10 lg:-left-10 bg-white shadow-lg px-4 py-4 space-y-2"
          >
            <h3 className="font-bold text-primary  text-lg md:text-xl">150+</h3>
            <p className="text-base text-[#19324D] leading-5 font-medium">
              Specialist
            </p>
            <p className="font-normal text-[#B6BCC6]">
              A dedicated team of business experts at your service.
            </p>
          </motion.div>
        </div>

        {/* RIGHT CONTENT AREA */}

        <div className=" order-2 lg:order-none">
          <div className="flex flex-col gap-4 md:gap-5 pb-6 md:pb-8 lg:pb-10 xl:-[50px]">
            <TopHeading
              title="About"
              heading={
                <>
                  Empowering Businesses <br /> Through{" "}
                </>
              }
              highlight={<> Insight and Innovation </>}
            />

            {/* Two small line points */}
            <div className="flex lg:flex-row flex-col md:gap-6 gap-4">
              <div className="flex items-center gap-3">
                <span className="bg-[#C4EE18] p-2 rounded-full flex-shrink-0">
                  <img src={heroIcon} alt="Background icon" className="" />
                </span>
                <p className="font-medium text-sm md:text-base text-[#19324D]">
                  We're Global Brand Agency
                </p>
              </div>
              <p className="text-[#5F758C] text-sm md:text-base font-normal">
                We help businesses grow confidently in the digital world
              </p>
            </div>
            <p className="text-[#5F758C] text-sm md:text-base font-normal leading-relaxed">
              {" "}
              We blend innovation with practical strategy to create meaningful
              solutions that adapt to your needs, simplify complexity, and
              unlock new opportunities for success.{" "}
            </p>
          </div>
          {/* Button */}
          <div className="flex">
            <Button title="Read More" />
          </div>
        </div>
      </div>
    </section>
  );
}
