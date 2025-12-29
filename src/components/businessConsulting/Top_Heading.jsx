export default function TopHeading({
  title,
  heading,
  highlight,
  subtitle,
  paragraph,
  className,
}) {
  return (
    <>
      {/* Label */}
      <div className="flex gap-6 md:gap-10 lg:gap-14 2xl:gap-[73px]">
        <div>
          <div className="flex items-center gap-2 lg:mt-3">
            {title && (
              <span className="w-2.5 h-2.5 md:w-3 md:h-3 bg-[#C4EE18] rounded-full"></span>
            )}
            <div>
              <p className="text-xs md:text-sm font-normal text-[#19324D] uppercase">
                {title}
              </p>
            </div>
          </div>
        </div>
        {/* Heading */}
        <div className={className}>
          <h2 className="text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] leading-snug">
            <span className="text-[#C4EE18] font-normal">{heading}</span>
            <span className="text-[#19324D] font-normal">{highlight}</span>
          </h2>

          {/* Sub text */}
          <p className="mt-4 md:mt-6 text-[#5F758C] text-sm md:text-base mb-4 md:mb-6 lg:mb-8 2xl:mb-10 max-w-2xl leading-relaxed">
            {subtitle}
          </p>

          {/* Paragraph */}
          {paragraph && (
            <p className="max-w-2xl text-[#5F758C] leading-relaxed">
              {paragraph}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
