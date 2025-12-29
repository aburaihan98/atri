import React from "react";

export default function PageTopHeader({
  label,
  titleLight,
  titleBold1,
  titleBold2,
  description,
  className = "",
}) {
  return (
    <div className={`mb-10 sm:mb-12 lg:mb-[60px] ${className}`}>
      <div>
        {/* Top Label */}
        <div className="flex items-center gap-2.5">
          <span className="w-[11px] h-[11px] bg-primary rounded-full" />
          <span className="text-[13px] text-[#19324D] uppercase">{label}</span>
        </div>

        {/* Heading + Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 justify-between items-start sm:items-end gap-6 sm:gap-4">
          <h2 className="mt-6 sm:mt-8 lg:mt-[30px] text-2xl sm:text-3xl lg:text-[40px] text-slate-800 leading-tight">
            <span className="font-light">{titleLight} </span>
            <span className="font-medium">{titleBold1}</span>
            <br className="hidden lg:block" />
            <span className="font-medium">{titleBold2}</span>
          </h2>

          <p className="text-[#5F758C]">{description}</p>
        </div>
      </div>
    </div>
  );
}
