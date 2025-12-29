import { useEffect, useRef } from "react";
import Button from "../button/Button";
import { useState } from "react";
import DotBlob from "../common/DotBlob";
import { motion } from "framer-motion";
import SectionHeader from "../common/SectionHeader";

const features = [
  {
    title: "Tips & Tutorials",
    description:
      "Step-by-step guides and actionable tips to help you master digital marketing strategies and grow your business effectively.",
    image:
      "https://images.unsplash.com/photo-1719933400095-8ef78e62af9b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8VGlwcyUyMCUyNiUyMFR1dG9yaWFsc3xlbnwwfHwwfHx8MA%3D%3D",
    active: true,
  },

  {
    title: "Latest Insights",
    description:
      "Stay ahead with the newest trends, industry updates, and expert analysis on what's shaping the digital landscape.",
    image:
      "https://plus.unsplash.com/premium_photo-1670275658567-9592c2e2d6fb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fExhdGVzdCUyMEluc2lnaHRzfGVufDB8fDB8fHww",
  },
  {
    title: "Creative Design",
    description:
      "Transform your brand with stunning visuals and thoughtful design that captures attention and drives engagement.",
    image:
      "https://images.unsplash.com/photo-1621111848501-8d3634f82336?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q3JlYXRpdmUlMjBEZXNpZ258ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Development",
    description:
      "Build robust, scalable, and high-performing digital solutions tailored to your business needs and goals.",
    image:
      "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RGV2ZWxvcG1lbnR8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Expert Opinions",
    description:
      "Learn from industry leaders and seasoned professionals sharing their knowledge and real-world experiences.",
    image:
      "https://plus.unsplash.com/premium_photo-1682146296703-f41318452774?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fEV4cGVydCUyME9waW5pb25zfGVufDB8fDB8fHww",
  },
  {
    title: "Perspective",
    description:
      "Gain fresh viewpoints and strategic thinking that challenge conventional approaches and inspire innovation.",
    image:
      "https://images.unsplash.com/photo-1523324761162-d261f3f30ab1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGVyc3BlY3RpdmV8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Social Media",
    description:
      "Amplify your reach and connect with your audience through powerful social media strategies and campaigns.",
    image:
      "https://images.unsplash.com/photo-1579869847557-1f67382cc158?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U29jaWFsJTIwTWVkaWF8ZW58MHx8MHx8fDA%3D",
  },
];

export default function WhyChooseUs({ bgColor = "#F5F5F5" }) {
  const [activeIndex, setActiveIndex] = useState(
    features.findIndex((f) => f.active) || 0
  );
  const sectionRef = useRef(null);
  const lastScrollTime = useRef(0);
  const scrollDebounce = 400;

  useEffect(() => {
    const handleWheel = (e) => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const navbarHeight = 96;
      const isInView = rect.top <= 100 && rect.bottom >= window.innerHeight / 2;

      if (!isInView) return;

      if (rect.top < navbarHeight && rect.top > navbarHeight - 10) {
        window.scrollTo({
          top: window.scrollY + (rect.top - navbarHeight),
          behavior: "auto",
        });
      }

      const now = Date.now();
      if (now - lastScrollTime.current < scrollDebounce) {
        e.preventDefault();
        return;
      }

      // Scrolling down
      if (e.deltaY > 0) {
        if (activeIndex < features.length - 1) {
          e.preventDefault();
          setActiveIndex((prev) => prev + 1);
          lastScrollTime.current = now;
        }
      }
      // Scrolling up
      else if (e.deltaY < 0) {
        if (activeIndex > 0) {
          e.preventDefault();
          setActiveIndex((prev) => prev - 1);
          lastScrollTime.current = now;
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [activeIndex]);

  const activeFeature = features[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="Container relative"
      style={{ backgroundColor: bgColor }}
    >
      <DotBlob top="141px" right="320px" zIndex="10" />
      <div className="">
        <SectionHeader
          label="Why Choose us"
          lightTitle="More Than an Agency — "
          boldTitle="We’re"
          breakTitle="Your Growth Partner."
          buttonText="Let's Talk"
        />
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-[75px] ">
          <div className=" relative flex flex-col sm:flex-row w-full lg:w-auto order-2 lg:order-1">
            <motion.div
              className="bg-primary w-full sm:w-[320px] lg:w-[369px] h-auto sm:h-[220px] lg:h-[250px] py-8 sm:py-12 lg:py-[70px] px-6 sm:px-8 lg:px-10 relative z-10 sm:-mr-[100px] lg:-mr-[150px] sm:-bottom-[120px] lg:-bottom-[168px] order-2 sm:order-1"
              animate={{
                y: [0, -5, 10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <h2 className="text-xl sm:text-2xl lg:text-[24px] font-medium mb-6 sm:mb-7 lg:mb-9 text-gray-800">
                {activeFeature.title}
              </h2>
              <p className="text-gray-600">{activeFeature.description}</p>
            </motion.div>
            <div className="w-full sm:w-[500px] lg:w-[636px] h-[300px] sm:h-[400px] lg:h-[464px] order-1 sm:order-2">
              <img
                className="w-full h-full"
                src={activeFeature.image}
                alt="Why Choose Us"
              />
            </div>
          </div>
          <div className=" text-xl sm:text-2xl md:text-3xl lg:text-[40px] space-y-4 text-gray-600 w-full lg:w-auto order-1 lg:order-2">
            {features.map((feature, index) => (
              <p
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer hover:text-gray-800 hover:font-medium transition-all ${
                  activeIndex === index
                    ? "text-gray-800 font-medium"
                    : "hover:text-gray-700"
                }`}
                key={index}
              >
                {feature.title}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
