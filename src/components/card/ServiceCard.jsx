import { motion } from "framer-motion";

export default function ServiceCard({ item }) {
  const MotionDiv = motion.div;

  return (
    <MotionDiv
      whileHover={{ y: window.innerWidth >= 1024 ? -25 : -8 }}
      transition={{ type: "spring", stiffness: 60, damping: 26 }}
      className=" bg-[#FFFFFF] px-4 md:px-6 lg:px-7 2xl:px-[30px] py-6 md:py-8 lg:py-10 2xl:py-[50px] h-full"
    >
      <div className="mb-4 md:mb-6 lg:mb-8 2xl:mb-10 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 2xl:w-[74px] 2xl:h-[74px]">
        <img
          className="w-full h-full text-primary"
          src={item?.icon}
          alt={item?.title}
        />
      </div>
      <h2 className="text-[#19324D] text-sm md:text-base lg:text-lg 2xl:text-[24px] font-medium mb-4 md:mb-5 lg:mb-6 2xl:mb-[30px]">
        {item?.title}
      </h2>
      <p className="text-[#5F758C] text-sm sm:text-base">{item?.description}</p>
    </MotionDiv>
  );
}
