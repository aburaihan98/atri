export default function FeaturesList({ title, subtitle, subItem }) {
  return (
    <div>
      <h2 className="text-sm md:text-base lg:text-lg 2xl:text-[24px] font-medium text-[#19324D] mb-4 md:mb-6 lg:mb-8 2xl:mb-10">
        {title}
      </h2>

      <p className="text-[#5F758C] text-sm md:text-base leading-relaxed mb-4 md:mb-6 lg:mb-8 2xl:mb-[43]">
        {subtitle}
      </p>

      <ul className="space-y-3 md:space-y-4 lg:space-y-5 2xl:space-y-6 text-[#19324d]">
        {subItem?.map((item, index) => (
          <li key={index} className="flex items-start gap-2 md:gap-3">
            <span className="text-[#C4EE18] text-lg">✔</span>
            <span className="text-base font-medium">{item}</span>{" "}
          </li>
        ))}
      </ul>
    </div>
  );
}
