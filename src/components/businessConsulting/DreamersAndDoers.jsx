import Button from "../button/Button";
import CircleBlob from "../common/CircleBlob";
import DotBlob from "../common/DotBlob";
import { motion } from "framer-motion";

const text1 = "A Team of Dreamers and Doers,";
const text2 = "Designing for the Future.";
const text3 = "Blending Creativity with Strategy,";
const text4 = "To Shape Digital Success.";

const letterContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const letter = {
  hidden: { color: "#B6BCC6" },
  visible: {
    color: "#FFFFFF",
    transition: { duration: 0.3 },
  },
};

const DreamersAndDoers = ({ bgImage }) => {
  const hasBg = !!bgImage;

  return (
    <div
      className="Container relative "
      style={{
        backgroundImage: hasBg ? `url(${bgImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <DotBlob bottom="210px" left="50px" />
      <CircleBlob top="107px" right="185px" zIndex="10" />
      <motion.p
        variants={letterContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className={`
               mb-6 md:mb-8 lg:mb-10 2xl:mb-[50px]
                text-[28px] md:text-[40px] lg:text-[52px] 2xl:text-[65px]
                leading-tight
                border-l-[1px] border-[#B6BCC6]  ${
                  hasBg ? "border-none" : "border-l-[1px] border-[#B6BCC6]"
                }`}
      >
        {/* Line 1 */}
        {text1.split("").map((char, i) => (
          <motion.span key={i} variants={letter} className="inline-block">
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}

        <br className=" hidden lg:block" />

        {/* Line 2 */}
        {text2.split("").map((char, i) => (
          <motion.span key={i} variants={letter} className="inline-block">
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}

        <br className=" hidden lg:block" />

        {/* Line 3 */}
        {text3.split("").map((char, i) => (
          <motion.span key={i} variants={letter} className="inline-block">
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}

        <br className=" hidden lg:block" />

        {/* Line 4 */}
        {text4.split("").map((char, i) => (
          <motion.span
            key={`l2-${i}`}
            variants={letter}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.p>

      <div className="mt-6 md:mt-8 lg:mt-10">
        <Button title="Get Started Now" />
      </div>
    </div>
  );
};

export default DreamersAndDoers;
