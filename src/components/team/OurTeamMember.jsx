import T1 from "../../assets/team/t1.jpg";
import T2 from "../../assets/team/t2.png";
import T3 from "../../assets/team/t3.png";
import T4 from "../../assets/team/t4.png";
import T5 from "../../assets/team/t5.png";
import T6 from "../../assets/team/t6.png";
import T7 from "../../assets/team/t7.png";
import T8 from "../../assets/team/t8.png";
import Facebook from "../../assets/marketingAgency/images/team/facebook.png";
import Instagram from "../../assets/marketingAgency/images/team/instagram.png";
import Twitter from "../../assets/marketingAgency/images/team/x-twitter.png";
import Linkedin from "../../assets/marketingAgency/images/team/linkedin.png";
import Whatsapp from "../../assets/marketingAgency/images/team/whatsapp.png";
import PageTopHeader from "../common/PageTopHeader";

const teamMembers = [
  {
    id: 1,
    name: "James Wilson",
    role: "Marketing Director",
    image: T1,
  },
  {
    id: 2,
    name: "David Chen",
    role: "Creative Director",
    image: T2,
  },
  {
    id: 3,
    name: "Maria Gomez",
    role: "Business Consultant",
    image: T3,
  },
  {
    id: 4,
    name: "Michael Brown",
    role: "Strategy Lead",
    image: T4,
  },
  {
    id: 5,
    name: "Michael Brown",
    role: "Strategy Lead",
    image: T5,
  },
  {
    id: 6,
    name: "Michael Brown",
    role: "Strategy Lead",
    image: T6,
  },
  {
    id: 7,
    name: "Michael Brown",
    role: "Strategy Lead",
    image: T7,
  },
  {
    id: 8,
    name: "Michael Brown",
    role: "Strategy Lead",
    image: T8,
  },
];

export function OurTeamMember() {
  return (
    <section className=" relative bg-[#F5F5F5]">
      <div className="Container">
        {/* Header */}
        <PageTopHeader
          label="our Team Member"
          titleLight="Meet the People Who Make It Happen"
          description="You are a startup looking to launch with impact or an established brand aiming to scale, our packages are designed to deliver creativity"
        />

        {/* Team Members Display */}
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto">
          {teamMembers.map((item) => (
            <div
              key={item.id}
              className="relative flex-shrink-0 h-[380px] lg:h-[464px] overflow-hidden group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 
                        bg-[linear-gradient(26.33deg,rgba(25,50,77,1),rgba(58,116,179,0)_64%)]
                        opacity-0 group-hover:opacity-100
                        transition-opacity duration-300"
              ></div>

              <button className="absolute top-1/2 -translate-y-1/2 right-4 md:right-6 lg:right-[30px] flex flex-col gap-2.5 py-5 px-[15px] bg-primary rounded-full opacity-0 group-hover:opacity-100">
                <img
                  className="w-5 h-5 md:w-[22px] md:h-[22px]"
                  src={Facebook}
                  alt="Facebook"
                />
                <img
                  className="w-5 h-5 md:w-[22px] md:h-[22px]"
                  src={Instagram}
                  alt="Instagram"
                />
                <img
                  className="w-5 h-5 md:w-[22px] md:h-[22px]"
                  src={Twitter}
                  alt="Twitter"
                />
                <img
                  className="w-5 h-5 md:w-[22px] md:h-[22px]"
                  src={Linkedin}
                  alt="Linkedin"
                />
                <img
                  className="w-5 h-5 md:w-[22px] md:h-[22px]"
                  src={Whatsapp}
                  alt="Whatsapp"
                />
              </button>

              {/* Content on Hover */}
              <div className=" flex items-end absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div>
                  <h3 className="text-white text-lg font-semibold">
                    {item.name}
                  </h3>
                  <p className="text-gray-300 text-sm">{item.role}</p>
                </div>
                {/* <div>
                  <img src={upRightArrow} alt="Arrow" className="w-8 h-8" />
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
