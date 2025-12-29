import { useState } from "react";
import A1 from "../../assets/digitalAgency/icons/faq/Arrow1.png";
import A2 from "../../assets/digitalAgency/icons/faq/Arrow2.png";
import SecondaryButton from "../button/SecondaryButton";
import Button from "../button/Button";

const faqs = [
  {
    question: "What makes your agency different from others?",
    answer:
      "You need to know about how we create, deliver, and measure success. Dive in and see why brands trust us to make marketing simple, smart, and effective.",
  },
  {
    question: "What industries or businesses do you specialize in?",
    answer:
      "We specialize in a wide range of industries including technology, healthcare, e-commerce, finance, and professional services. Our diverse experience allows us to bring fresh perspectives to any sector.",
  },
  {
    question: "Can I schedule consultation before starting a project?",
    answer:
      "We offer free initial consultations to understand your needs, discuss your goals, and determine how we can best help you achieve success.",
  },
  {
    question: "What marketing services do you offer?",
    answer:
      "We offer comprehensive marketing services including brand strategy, digital marketing, content creation, social media management, SEO, PPC advertising, and web development.",
  },
  {
    question: "How do you develop a marketing strategy for a new client?",
    answer:
      "We start with a thorough discovery phase to understand your business, target audience, and goals. Then we create a customized strategy that aligns with your objectives and budget.",
  },
  {
    question: "Do you handle both online and offline marketing?",
    answer:
      "Yes, we provide integrated marketing solutions that cover both digital and traditional channels to ensure maximum reach and impact for your brand.",
  },
];

export default function ServiceFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="mt-[60px]">
      <div className="">
        <div className="">
          {/* Left Column */}
          <div className="">
            <h2 className=" text-2xl md:text-3xl lg:text-[2.5rem] text-[#19324D] leading-tight mb-4 md:mb-6 lg:mb-[30px]">
              Frequently Asked Question
            </h2>
            <p className="text-slate-500 leading-relaxed mb-6 md:mb-8 lg:mb-10">
              We develop strong, strategic brands that accelerate business
              growth. Through clear messaging, distinctive design, and
              consistent identity, we ensure your brand communicates value and
              builds authority in your industry.
            </p>
          </div>

          {/* Right Column - FAQ Accordion */}
          <div className="flex flex-col gap-3 md:gap-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-slate-200  overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between py-6 md:py-8 lg:py-10 px-5 md:px-6 lg:px-[30px] text-left transition-colors cursor-pointer"
                >
                  <span className="font-medium text-slate-800">
                    {faq.question}
                  </span>
                  <img src={openIndex === index ? A2 : A1} alt="Arrow" />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="px-5 md:px-6 lg:px-[30px] pb-6 md:pb-8 lg:pb-10 text-slate-500 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
