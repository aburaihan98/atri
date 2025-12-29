import { useState } from "react";
import Facebook from "../../assets/socialIcon/facebook.png";
import Instagram from "../../assets/socialIcon/instagram.png";
import Twitter from "../../assets/socialIcon/twitter.png";
import Linkedin from "../../assets/socialIcon/linkedin.png";
import Whatsapp from "../../assets/socialIcon/whatsapp.png";
import Video from "../../assets/digitalAgency/icons/Video.png";
import Button from "../button/Button";
import { motion } from "framer-motion";
import B1 from "../../assets/digitalAgency/banner/b1.png";
import B2 from "../../assets/digitalAgency/banner/b2.png";
import B3 from "../../assets/digitalAgency/banner/b3.png";
import B5 from "../../assets/digitalAgency/banner/b5.png";
import B6 from "../../assets/digitalAgency/banner/b6.png";
import B7 from "../../assets/digitalAgency/banner/b7.png";
import DotBlob from "../common/DotBlob";
import CircleBlob from "../common/CircleBlob";
import DottedBackground from "../common/DottedBackground";

export default function Banner() {
  const [openVideo, setOpenVideo] = useState(false);

  // Animation variants
  const imageVariants = {
    hiddenTop: { y: -200, opacity: 0 },
    hiddenBottom: { y: 200, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="flex justify-center">
      <div className="py-6 md:py-8 lg:py-16 2xl:py-[100px] mx-4 sm:mx-6 md:mx-10 lg:mx-16 2xl:mx-[100px] max-w-[1920px] relative overflow-hidden">
        <DottedBackground />
        <CircleBlob top="68px" left="100px" />
        <DotBlob top="300px" left="212px" />
        <DotBlob top="309px" right="200px" />
        <CircleBlob bottom="6%" centered={true} />
        {/* Social Icons - Left Side */}
        <div className="hidden lg:block absolute top-1/3 -translate-y-1/2">
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col gap-2.5">
              <img src={Facebook} alt="Facebook" className="w-6 h-6" />
              <img src={Instagram} alt="Instagram" className="w-6 h-6" />
              <img src={Twitter} alt="Twitter" className="w-6 h-6" />
              <img src={Linkedin} alt="Linkedin" className="w-6 h-6" />
              <img src={Whatsapp} alt="Whatsapp" className="w-6 h-6" />
            </div>
            <div className="w-px h-28 bg-gray-300"></div>
            <h6
              className="font-medium text-[#B6BCC6] text-sm tracking-widest"
              style={{
                writingMode: "vertical-rl",
                textOrientation: "sideways",
                transform: "rotate(180deg)",
                letterSpacing: "0.3em",
              }}
            >
              Follow Us
            </h6>
          </div>
        </div>
        <div>
          <h1 className="text-secondary text-[28px] md:text-[40px] lg:text-[52px] 2xl:text-[65px] leading-tight font-bold text-center">
            Powering Brands Through <br className=" hidden md:block" /> Smart
            <span className="text-primary"> Digital Solutions</span>
          </h1>
          <p className="my-4 md:my-6 lg:my-8 2xl:my-10 text-center text-sm sm:text-base">
            We are a results-driven digital agency dedicated to helping{" "}
            <br className=" hidden lg:block" /> brands grow in today’s
            fast-changing world.
          </p>
          <div className="flex flex-row justify-center items-center gap-4 md:gap-5 lg:gap-[27px]">
            <Button title="Discover More" />
            <div
              onClick={() => setOpenVideo(true)}
              className="flex items-center gap-4 cursor-pointer"
            >
              <img src={Video} alt="Video" />
              <h2 className="font-medium">How It’s Work</h2>
            </div>
          </div>
        </div>
        {/* Animated Banner Images */}
        <div className="grid grid-cols-6 gap-[1px] mt-10">
          <motion.div
            className="flex items-end justify-center mb-11"
            initial="hiddenTop"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            variants={imageVariants}
          >
            <img src={B1} alt="Banner" className="w-full h-auto" />
          </motion.div>

          <motion.div
            className="mt-9"
            initial="hiddenBottom"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            variants={imageVariants}
          >
            <img src={B2} alt="Banner" className="w-full h-auto" />
          </motion.div>

          <motion.div
            initial="hiddenTop"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            variants={imageVariants}
          >
            <img src={B3} alt="Banner" className="w-full h-auto" />
          </motion.div>

          <motion.div
            className="mt-[30px]"
            initial="hiddenBottom"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            variants={imageVariants}
          >
            <img src={B5} alt="Banner" className="w-full h-auto" />
          </motion.div>

          <motion.div
            className="flex items-end"
            initial="hiddenTop"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            variants={imageVariants}
          >
            <img src={B6} alt="Banner" className="w-full h-auto" />
          </motion.div>

          <motion.div
            className="flex items-center justify-center"
            initial="hiddenBottom"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            variants={imageVariants}
          >
            <img src={B7} alt="Banner" className="w-full h-auto" />
          </motion.div>
        </div>
        {/* ================= MODAL ================= */}
        {openVideo && (
          <div
            className="fixed inset-0 md:items-start lg:items-start md:pt-36 lg:pt-36  bg-black/70 flex items-center justify-center z-50"
            onClick={() => setOpenVideo(false)}
          >
            <div
              className="bg-white rounded-lg w-[90%] md:w-[80%] lg:w-[800px] p-4 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setOpenVideo(false)}
                className="absolute -top-3 -right-3 bg-black text-white w-8 h-8 rounded-full cursor-pointer"
              >
                ✕
              </button>

              {/* YouTube Video */}
              <div className="aspect-video">
                <iframe
                  className="w-full h-full rounded-md"
                  src="https://www.youtube.com/embed/vquNo3S5eYI"
                  title="YouTube video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
