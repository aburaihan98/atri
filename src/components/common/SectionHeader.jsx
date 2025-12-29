import Button from "../button/Button";

export default function SectionHeader({
  label,
  lightTitle,
  boldTitle,
  breakTitle,
  buttonText,
  showButton = true,
}) {
  return (
    <div className="mb-6 md:mb-9 lg:mb-12 2xl:mb-[60px]">
      {/* Label */}
      <div className="flex items-center gap-2.5 mb-3 md:mb-[18px] lg:mb-6 2xl:mb-[30px]">
        <span className="w-[11px] h-[11px] bg-primary rounded-full" />
        <span className="text-[13px] text-[#19324D] uppercase">{label}</span>
      </div>

      {/* Heading + Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 sm:gap-4">
        <h2 className=" text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] text-[#19324D] leading-tight">
          {lightTitle && <span className="font-light">{lightTitle} </span>}
          {boldTitle && <span className="font-medium">{boldTitle}</span>}

          {breakTitle && (
            <>
              <br className="hidden md:block" />
              <span className="font-medium"> {breakTitle}</span>
            </>
          )}
        </h2>

        {showButton && (
          <div className="w-full sm:w-auto">
            <Button title={buttonText || "View More"} />
          </div>
        )}
      </div>
    </div>
  );
}
