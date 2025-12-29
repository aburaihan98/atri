import icons1 from "../../assets/businessConsulting/icon/icons-1.png";
import icons2 from "../../assets/businessConsulting/icon/icons-2.png";
import icons3 from "../../assets/businessConsulting/icon/icons-3.png";
import icons4 from "../../assets/businessConsulting/icon/icons-4.png";
import OurServiceCard from "./OurServiceCard";

const serviceData = [
  {
    id: 1,
    icon: icons1,
    title: "Innovation",
    description:
      "Our smart tools and expert insights help your business stay ahead in a rapidly changing world.",
  },
  {
    id: 2,
    icon: icons2,
    title: "Advantage",
    description:
      "Our smart tools and expert insights help your business stay ahead in a rapidly changing world.",
  },
  {
    id: 3,
    icon: icons3,
    title: "Growth",
    description:
      "Our smart tools and expert insights help your business stay ahead in a rapidly changing world.",
  },
  {
    id: 4,
    icon: icons4,
    title: "Perspective",
    description:
      "Our smart tools and expert insights help your business stay ahead in a rapidly changing world.",
  },
];

export default function OurCoreStrengths() {
  return (
    <div className="Container relative bg-[#fafafa]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-stretch">
        {serviceData?.map((item) => (
          <OurServiceCard key={item?.id} item={item} />
        ))}
      </div>
    </div>
  );
}
