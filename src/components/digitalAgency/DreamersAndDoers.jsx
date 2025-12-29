import React from "react";
import { motion } from "framer-motion";
import Button from "../button/Button";
import DotBlob from "../common/DotBlob";
import CircleBlob from "../common/CircleBlob";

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
    color: "#19324D",
    transition: { duration: 0.3 },
  },
};

export default function DreamersAndDoers() {
  return (
    <div className="Container bg-white relative">
      <DotBlob top="300px" left="80px" />
      <CircleBlob top="107px" right="123px" zIndex={10} />

      <div className="">
        <motion.p
          variants={letterContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="pl-4 md:pl-6 lg:pl-8 2xl:pl-10 mb-6 md:mb-8 lg:mb-10 2xl:mb-[50px] text-[32px] md:text-[45px] lg:text-[55px] 2xl:text-[65px] leading-tight border-l-[1px] border-[#B6BCC6]"
        >
          {/* Line 1 */}
          {text1.split("").map((char, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}

          <br className="hidden lg:block" />

          {/* Line 2 */}
          {text2.split("").map((char, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}

          <br className="hidden lg:block" />

          {/* Line 3 */}
          {text3.split("").map((char, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}

          <br className="hidden lg:block" />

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

        <div className="pl-4 sm:pl-6 lg:pl-10">
          <Button title="Get Started Now" />
        </div>
      </div>
    </div>
  );
}
