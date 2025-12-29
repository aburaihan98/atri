import { Link } from "react-router-dom";
import ArrowRight from "../../assets/digitalAgency/icons/arrow/up-right-arrow.png";

export default function LatestWorkCard({ work }) {
  return (
    <Link to={`/our-projects/${work.id}`}>
      <div className="group cursor-pointer">
        <div className="mb-5 sm:mb-6 lg:mb-[30px] h-[250px] sm:h-[300px] lg:h-[354px] overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
            src={work.image}
            alt={work.title}
          />
        </div>
        <h2 className="text-lg sm:text-xl lg:text-[24px] font-medium mb-3 sm:mb-4 lg:mb-5">
          {work.title}
        </h2>
        <p className="text-sm sm:text-base mb-2.5 text-[#5F758C]">
          {work.description}
        </p>
        <img
          src={ArrowRight}
          alt="Arrow Right"
          className="w-5 h-5 sm:w-6 sm:h-6 text-[#19324D] transition-transform group-hover:translate-x-2"
        />
      </div>
    </Link>
  );
}
