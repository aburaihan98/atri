import Quote from "../../assets/marketingAgency/icon/Quote.png";
import T1 from "../../assets/marketingAgency/images/testimonials/T1.png";
import Button from "../button/Button";
import CircleBlob from "../common/CircleBlob";
import PageTopHeader from "../common/PageTopHeader";

const testimonials = [
  {
    id: 1,
    text: "Their team completely transformed our online presence. From a fresh website to data-driven marketing, we've seen a 40% increase in leads. Highly recommend their strategic approach!",
    name: "James Carter",
    position: "CEO, TechVentures",
    column: 1,
  },
  {
    id: 2,
    text: "We saw incredible results within just three months with the digital marketing strategies. Our social media engagement tripled, and the ROI was outstanding!",
    name: "Sarah Mitchell",
    position: "Marketing Director",
    column: 1,
  },
  {
    id: 3,
    text: "Their team completely transformed our online presence. From a fresh website to data-driven marketing, we've seen a 40% increase in leads. Highly recommend their strategic approach!",
    name: "Jennifer Bell",
    position: "Founder, StartupHub",
    column: 2,
  },
  {
    id: 4,
    text: "The team was incredibly responsive and delivered beyond our expectations. Our conversion rates have never been better!",
    name: "Michael Ross",
    position: "COO, InnovateCo",
    column: 2,
  },
  {
    id: 5,
    text: "Their team completely transformed our online presence. From a fresh website to data-driven marketing, we've seen a 40% increase in leads. Highly recommend their strategic approach!",
    name: "James Carter",
    position: "CEO, TechVentures",
    column: 1,
  },
  {
    id: 6,
    text: "We saw incredible results within just three months with the digital marketing strategies. Our social media engagement tripled, and the ROI was outstanding!",
    name: "Sarah Mitchell",
    position: "Marketing Director",
    column: 1,
  },
  {
    id: 7,
    text: "Their team completely transformed our online presence. From a fresh website to data-driven marketing, we've seen a 40% increase in leads. Highly recommend their strategic approach!",
    name: "Jennifer Bell",
    position: "Founder, StartupHub",
    column: 2,
  },
  {
    id: 8,
    text: "The team was incredibly responsive and delivered beyond our expectations. Our conversion rates have never been better!",
    name: "Michael Ross",
    position: "COO, InnovateCo",
    column: 2,
  },
];
export function Testimonials() {
  return (
    <section className="Container relative bg-gray-100">
      <CircleBlob right="132px" top="1500px" zIndex="50" />
      <div className="">
        <PageTopHeader
          label="our Team Member"
          titleLight="Meet the People Who Make It Happen"
          //   titleBold1="Design,"
          //   titleBold2="Tech & Strategy"
          description="You are a startup looking to launch with impact or an established brand aiming to scale, our packages are designed to deliver creativity"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white px-[30px] py-11">
              {/* Quote icon */}
              <div className=" mb-[40px]">
                <img src={Quote} alt="Quote Icon" className="w-3.5 h-[25px]" />
              </div>
              <p className="text-gray-600 text-xl md:text-[24px] leading-relaxed mb-[30px]">
                {testimonial.text}
              </p>
              <div className="flex items-center gap-[18px]">
                <div className="w-[50px] h-[50px] rounded-full bg-gray-300 overflow-hidden">
                  <img
                    src={T1}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-[#0f1c35] text-[24px] mb-[15px]">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-6 md:mt-8 lg:mt-10 2xl:mt-[50px]">
        <Button title="View More" />
      </div>
    </section>
  );
}
