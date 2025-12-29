import { useNavigate } from "react-router-dom";
import DotBlob from "./DotBlob";
import CircleBlob from "./CircleBlob";
import DottedBackground from "./DottedBackground";

export default function PageBanner({
  title,
  description,
  currentPage,
  image,
  imageAlt,
}) {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden Container ">
      <DotBlob bottom="88px" left="212px" />
      <DotBlob bottom="78px" right="360px" />
      <CircleBlob top="64px" left="100px" zIndex="50" />
      <CircleBlob bottom="138px" right="605px" zIndex="50" />
      <DottedBackground />
      <div className="relative z-10">
        <div className="grid md:grid-cols-2">
          {/* LEFT */}
          <div>
            <h2 className="font-medium text-3xl md:text-3xl lg:text-[40px] mb-4 md:mb-6 lg:mb-[30px]">
              {title}
            </h2>

            <p className="text-[#5F758C] text-base leading-relaxed tracking-[2%]">
              {description}
            </p>
          </div>

          {/* RIGHT (Breadcrumb) */}
          <div className="flex items-center md:justify-end justify-start gap-1 mt-2 cursor-pointer">
            {/* Home */}
            <span
              onClick={() => navigate("/")}
              className="text-sm font-medium cursor-pointer text-slate-400 transition-colors"
            >
              Home
            </span>
            <span
              onClick={() => navigate("/")}
              className="text-sm font-medium text-slate-400 transition-colors cursor-pointer "
            >
              / Pages
            </span>
            {/* Dynamic Breadcrumb */}
            {currentPage.map((page, index) => {
              const isLast = index === currentPage.length - 1;
              return (
                <span key={index} className="flex items-center ">
                  <span className="text-slate-400">/</span>
                  <span
                    onClick={() => !isLast && page.path && navigate(page.path)}
                    className={`${
                      isLast
                        ? "text-slate-800 font-semibold cursor-pointer"
                        : "cursor-pointer hover:text-primary  text-slate-400 font-medium"
                    }`}
                  >
                    {page}
                  </span>
                </span>
              );
            })}
          </div>
        </div>
        {image && (
          <div className="mt-8 md:mt-12 lg:mt-[60px] h-[300px] md:h-[400px] lg:h-[518px] flex items-center justify-center">
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
