import F1 from "../../assets/marketingAgency/images/features/F1.png";
import Button from "../button/Button";

export function Features() {
  return (
    <section className="relative bg-[#0a2528] overflow-hidden">
      <div className="px-4 md:px-8 lg:px-[150px] 2xl:px-[200px] max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-10 lg:gap-12">
          {/* Left Content */}
          <div className="lg:w-1/2 py-12 sm:py-16 lg:py-24">
            <h2 className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-white leading-tight mb-6 lg:mb-10">
              Packed With Powerful Features
              {/* <br /> */}
              Built to automate, personalize, and
              {/* <br /> */}
              scale
            </h2>

            <p className="text-white/70  mb-8 md:mb-10 lg:mb-[50px] max-w-md">
              BookZo is an intelligent AI-powered chatbot platform designed to
              transform how businesses interact with their customers
            </p>

            <Button title="Book Us Now" />
          </div>

          {/* Right Content - Woman with laptop */}
          <div className="lg:w-1/2 flex justify-end self-end">
            <div className="relative">
              <img
                src={F1}
                alt="Professional woman with glasses holding laptop"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
