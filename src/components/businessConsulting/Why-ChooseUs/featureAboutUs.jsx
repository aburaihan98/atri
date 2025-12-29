import FeatureBgImg from "../../../assets/businessConsulting/image/feature-bg.png";
import FeaturesList from "./features_List";

export default function FeatureAboutUs({ data }) {
  return (
    <section className=" bg-[#fefff9]">
      <div className="px-4 md:px-5 lg:px-6 2xl:px-[30px] py-6 md:py-8 lg:py-10 2xl:py-[60px] grid lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 xl:gap-10 items-center">
        {/* Left Image */}
        <div className=" h-[300px] md:h-[450px] lg:h-[612px]">
          <img
            src={data.image}
            alt="Team work"
            className="w-full h-full object-cover "
          />
        </div>
        {/* Right Content */}
        <FeaturesList
          title={data.title}
          subtitle={data.subtitle}
          subItem={data.subItem}
        />
      </div>
    </section>
  );
}
