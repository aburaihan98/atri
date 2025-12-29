import YGYP1 from "../../assets/digitalAgency/icons/your-grow-your-plan/YGYP1.png";
import YGYP2 from "../../assets/digitalAgency/icons/your-grow-your-plan/YGYP2.png";
import Button from "../button/Button";

export default function YourGrowYourPlanCard({
  plan,
  cardBorder,
  priceBorder,
}) {
  const { planName, price, period, features } = plan;

  return (
    <div
      className={`p-6 sm:p-8 lg:p-10 hover:-mt-4 sm:hover:-mt-5 lg:hover:-mt-6 group bg-white transition-all duration-500 cursor-pointer hover:shadow-xl ${cardBorder}`}
    >
      <p className="text-lg sm:text-xl mb-5 sm:mb-6 lg:mb-7 group-hover:text-primary">
        {planName}
      </p>
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.5rem] pb-6 sm:pb-8 lg:pb-10 mb-6 sm:mb-7 lg:mb-8 border-b border-slate-200  font-medium ${priceBorder}`}
      >
        {price}{" "}
        <span className="text-base sm:text-lg lg:text-xl">/ {period}</span>
      </h2>

      {/* Features List */}
      <ul className="space-y-3 sm:space-y-4 lg:space-y-5 mb-8 sm:mb-10 lg:mb-12">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex items-start gap-2.5 text-sm sm:text-base"
          >
            <div className="relative w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0">
              {/* Default icon */}
              <img
                src={YGYP1}
                className="absolute inset-0 w-5 h-5 sm:w-6 sm:h-6 opacity-100 group-hover:opacity-0 transition-opacity duration-200"
              />
              {/* Hover icon */}
              <img
                src={YGYP2}
                className="absolute inset-0 w-5 h-5 sm:w-6 sm:h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              />
            </div>
            <span className="">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      {/* Default Button */}
      <div className="block group-hover:hidden">
        <Button title="Get Started Now" bg="#19324D" text="white" />
      </div>

      {/* Hover Button */}
      <div className="hidden group-hover:block">
        <Button title="Get Started Now" bg="#C4EE18" text="#19324D" />
      </div>
    </div>
  );
}
