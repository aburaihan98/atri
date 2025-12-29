import React, { useState } from "react";
import Search from "../../assets/blog/search.png";
import LeftArrow from "../../assets/service/left-arrow.png";
import { Link } from "react-router-dom";
import RecentNews1 from "../../assets/blog/recent-news-1.png";
import RecentNews2 from "../../assets/blog/recent-news-2.png";
import RecentNews3 from "../../assets/blog/recent-news-3.png";
import BlogDetails1 from "../../assets/blog/blog-details-1.png";
import BlogDetails2 from "../../assets/blog/blog-details-2.png";
import BlogDetails3 from "../../assets/blog/blog-details-3.png";
import Comma from "../../assets/blog/comma.png";
import Profile from "../../assets/blog/profile.png";
import Profile2 from "../../assets/blog/profile-2.png";
import Profile3 from "../../assets/blog/profile-3.png";
import Reply from "../../assets/blog/reply.png";
import Facebook from "../../assets/socialIcon/facebook.png";
import Instagram from "../../assets/socialIcon/instagram.png";
import Twitter from "../../assets/socialIcon/twitter.png";
import Linkedin from "../../assets/socialIcon/linkedin.png";
import Whatsapp from "../../assets/socialIcon/whatsapp.png";

const blogData = [
  {
    id: 1,
    image: RecentNews1,
    title: "From Creative Concepts to Strategy, Explore What Drives Success.",
    date: "15 January 2025",
  },
  {
    id: 2,
    image: RecentNews2,
    title: "From Creative Concepts to Strategy, Explore What Drives Success.",
    date: "16 January 2025",
  },
  {
    id: 3,
    image: RecentNews3,
    title: "From Creative Concepts to Strategy, Explore What Drives Success.",
    date: "17 January 2025",
  },
];

const blogTags = [
  {
    id: 1,
    name: "Digital Marketing",
  },
  {
    id: 2,
    name: "Business Strategy",
  },
  {
    id: 3,
    name: "Creative Design",
  },
  {
    id: 4,
    name: "UX/UI",
  },
  {
    id: 5,
    name: "Branding",
  },
  {
    id: 6,
    name: "Content Marketing",
  },
  {
    id: 7,
    name: "Web Development",
  },
  {
    id: 8,
    name: "SEO Optimization",
  },
];

export default function NewsBlogDetailsContent() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedTagIndex, setSelectedTagIndex] = useState(1);

  const tableOfContents = [
    "Web Development",
    "Branding",
    "UI/UX Design",
    "Digital Strategy",
    "Social media",
  ];

  return (
    <div className="Container bg-[#FAFAFA]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6">
        <div className=" col-span-4 space-y-4 md:space-y-6 lg:space-y-[30px]">
          <div className="bg-white py-8 px-5 sm:py-10 sm:px-6 lg:py-[50px] lg:px-[30px]">
            <h2 className="text-2 md:text-3 lg:text-[40px] font-medium mb-4 md:mb-6 lg:mb-[30]">
              Search Here
            </h2>
            <div className="flex gap-3 sm:gap-4 lg:gap-5">
              <div className=" flex-1 py-3 px-4 sm:py-4 sm:px-5 lg:py-5 lg:px-[30px] border-[1px] border-[#DADADAF2]">
                <span className="text-[#5F758C]">Search Blog</span>
              </div>
              <div className=" flex items-center justify-center py-3 px-4 sm:py-[13px] sm:px-[18px] rounded-b-[2px] rounded-r-[2px] rounded-tl-[8px] bg-primary ">
                <img className="w-6 h-6" src={Search} alt="Search" />
              </div>
            </div>
          </div>
          <div className="bg-white py-6 px-4 sm:py-8 sm:px-6 md:py-10 md:px-8 lg:py-[50px] lg:px-[30px]">
            <h3 className="text-2xl md:text-3xl lg:text-[40px] font-medium text-[#19324D] mb-5 sm:mb-6 lg:mb-[30px] uppercase tracking-wide">
              Category
            </h3>
            <div className="space-y-2.5">
              {tableOfContents.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <Link
                    key={index}
                    to={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => setActiveIndex(index)}
                    className={`p-4 sm:p-5 lg:p-[30px] border border-[#DADADAF2] flex items-center justify-between transition-colors duration-300 ${
                      isActive ? "text-[#19324D]" : "text-[#5F758C]"
                    }
              `}
                  >
                    <span className="text-base sm:text-lg lg:text-[20px]">
                      {item}
                    </span>

                    <img
                      src={LeftArrow}
                      alt="LeftArrow"
                      className={isActive ? "opacity-100" : "opacity-60"}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="bg-white py-6 px-4 sm:py-8 sm:px-6 md:py-10 md:px-8 lg:py-[50px] lg:px-[30px]">
            <h3 className="text-[20px] md:text-[28px] lg:text-[34px] 2xl:text-[40px] font-medium text-[#19324D] mb-[30px] uppercase tracking-wide">
              Recent News
            </h3>
            <div className=" space-y-4 sm:space-y-5">
              {blogData.map((item, index) => (
                <div key={index}>
                  <Link to="/">
                    <div className="p-4 sm:p-6 lg:p-8 border-[1px] border-[#DADADAF2]">
                      <img
                        className="w-full h-20 md:h-[100px] lg:h-[115px] 2xl:h-[131px] mb-2 md:mb-4 object-cover"
                        src={item?.image}
                        alt={item?.title}
                      />
                      <p className="text-xs sm:text-[13px] text-[#5F758C] mb-2 md:mb-2.5">
                        {item?.date}
                      </p>
                      <h2 className="text-base sm:text-lg lg:text-[20px]">
                        {item?.title}
                      </h2>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white py-6 px-4 sm:py-8 sm:px-6 md:py-10 md:px-8 lg:py-[50px] lg:px-[30px]">
            <h3 className="text-2xl md:text-3xl lg:text-[40px] font-medium text-[#19324D] mb-[30px] uppercase tracking-wide">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {blogTags.map((item, index) => (
                <div key={index}>
                  <button
                    onClick={() => setSelectedTagIndex(index)}
                    className={`py-2 px-3 sm:py-2.5 sm:px-4 lg:p-[15px] rounded-[2px] cursor-pointer ${
                      selectedTagIndex === index
                        ? "bg-[#C4EE18]"
                        : "bg-[#EAEAEA]"
                    }`}
                  >
                    <span className="text-xs sm:text-base">{item?.name}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-8">
          <div className="h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] mb-4 sm:mb-6 md:mb-8 lg:mb-10">
            <img
              className="w-full h-full object-cover"
              src={BlogDetails1}
              alt="Blog Details"
            />
          </div>
          <p className="text-xs sm:text-sm  text-[#5F758C] mb-4 md:mb-6 lg:mb-[30px]">
            18 January 2025
          </p>
          <p className="text-sm sm:text-base text-[#19324D] mb-3 md:mb-4 lg:mb-5">
            Our blog brings you fresh perspectives, innovative strategies, and
            creative inspiration. Whether you're exploring new possibilities or
            looking for actionable advice, you'll find content that fuels your
            curiosity and sparks new ideas. Stay informed with our blog, where
            we break down important topics, share expert strategies, and provide
            real-world insights. Designed for professionals and business owners,
            our content helps you stay competitive and future-ready.
          </p>
          <p className="text-[#19324D] mb-6 md:mb-8 lg:mb-10">
            Our blog delivers valuable knowledge for anyone looking to grow,
            innovate, and succeed. From expert advice to real-world strategies,
            each post is crafted to give you timeless insights you can use right
            away.Explore our blog for quick insights, expert tips, and inspiring
            stories designed to help you learn, grow, and stay updated.
          </p>
          <div className="flex gap-4 sm:gap-6 lg:gap-[30px] py-8 px-5 sm:py-10 sm:px-8 lg:py-[60px] lg:px-[50px] border-[1px] border-[#DCDCDC]">
            <div className="w-32 md:w-40 lg:w-20 h-9">
              <img className="w-full h-full" src={Comma} alt="Comma" />
            </div>
            <div>
              <p className="text-[#19324D] text-4 md:text-5 mb-4 md:mb-[25px]">
                ATRI is built to empower learners, professionals, and knowledge
                seekers. With curated collections, advanced search, and seamless
                access across devices
              </p>
              <div className="flex items-center gap-5">
                <div className="w-12 h-12">
                  <img
                    className="w-full h-full rounded-full"
                    src={Profile}
                    alt="Profile"
                  />
                </div>
                <div className="text-5">
                  <h4 className="font-medium text-[#19324D]">James Carter</h4>
                  <h6 className="text-[#5F758C]">CEO at NovaTech</h6>
                </div>
              </div>
            </div>
          </div>
          <p className=" py-6 md:py-8 lg:py-10 text-[#19324D]">
            Every brand has a story, and we help you tell it beautifully.
            Through thoughtful design and meaningful messaging, we shape a brand
            identity that speaks to the heart and creates genuine connections
            with your customers.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-3 md:gap-3 lg:gap-6 overflow-hidden">
            <img
              className="w-full sm:w-1/2 h-[206px] object-cover"
              src={BlogDetails2}
              alt="Blog Details image"
            />
            <img
              className="w-full sm:w-1/2 h-[206px] object-cover"
              src={BlogDetails3}
              alt="Blog Details image"
            />
          </div>
          <p className=" py-6 md:py-8 lg:py-10 text-[#19324D]">
            Our blog brings you fresh perspectives, innovative strategies, and
            creative inspiration. Whether you're exploring new possibilities or
            looking for actionable advice, you'll find content that fuels your
            curiosity and sparks new ideas. This blog is built for our
            community. Here, we share knowledge, celebrate success, and open
            conversations that matter. Join us as we explore new ideas and grow
            together.
          </p>
          <div className="py-4 px-5 sm:py-[18px] 2xl:px-[30px] border-b-[1px] border-t-[1px] border-[#DCDCDC] flex flex-col lg:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span className="text-[#0F2342] mr-[30px]">Tag :</span>
              <button className="p-[15px] bg-[#EAEAEA] text-[#19324D] mr-2.5">
                Solution
              </button>
              <button className="p-[15px] bg-[#EAEAEA] text-[#19324D]">
                Creativity
              </button>
            </div>
            <div className="text-[#19324D] flex gap-2.5">
              <span>Social Share :</span>
              <img
                className="w-[22px] h-[22px]"
                src={Facebook}
                alt="Facebook"
              />
              <img
                className="w-[22px] h-[22px]"
                src={Instagram}
                alt="Instagram"
              />
              <img className="w-[22px] h-[22px]" src={Twitter} alt="Twitter" />
              <img
                className="w-[22px] h-[22px]"
                src={Linkedin}
                alt="Linkedin"
              />
              <img
                className="w-[22px] h-[22px]"
                src={Whatsapp}
                alt="Whatsapp"
              />
            </div>
          </div>
          {/* Comment */}
          <div className="py-8 sm:py-10 lg:py-[60px]">
            <h4 className="font-medium text-xl mb-6 md:mb-8 lg:mb-10">
              Comment (3)
            </h4>
            <div className=" space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-[30px]">
              <div className="pb-5 border-b-[1px] border-[#DCDCDC]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10">
                      <img
                        className="w-full h-full rounded-full"
                        src={Profile2}
                        alt="Profile"
                      />
                    </div>
                    <div className="text-5">
                      <h4 className="font-medium text-[#19324D]">
                        James Carter
                      </h4>
                      <h6 className="text-[#5F758C]">CEO at NovaTech</h6>
                    </div>
                  </div>
                  <div className="flex items-center gap-[5px]">
                    <img className="w-5 h-5" src={Reply} alt="Reply" />
                    <span className="text-[#19324D]">Reply</span>
                  </div>
                </div>
                <p className="mt-4 text-[#5F758C]">
                  Our seasoned experts deliver personalized consulting services
                  that drive performance and growth. We understand your unique
                  challenges and provide practical, innovative solutions.
                  Achieve your business goals with our dedicated support
                </p>
              </div>
              <div className="pb-5 border-b-[1px] border-[#DCDCDC]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10">
                      <img
                        className="w-full h-full rounded-full"
                        src={Profile3}
                        alt="Profile"
                      />
                    </div>
                    <div className="text-5">
                      <h4 className="font-medium text-[#19324D]">
                        James Carter
                      </h4>
                      <h6 className="text-[#5F758C]">CEO at NovaTech</h6>
                    </div>
                  </div>
                  <div className="flex items-center gap-[5px]">
                    <img className="w-5 h-5" src={Reply} alt="Reply" />
                    <span className="text-[#19324D]">Reply</span>
                  </div>
                </div>
                <p className="mt-4 text-[#5F758C]">
                  Our seasoned experts deliver personalized consulting services
                  that drive performance and growth. We understand your unique
                  challenges and provide practical, innovative solutions.
                  Achieve your business goals with our dedicated support
                </p>
              </div>
            </div>
          </div>
          <div className="">
            <h3 className="text-xl text-[#19324D] font-medium mb-4 md:mb-6 lg:mb-[30px]">
              Leave A Reply
            </h3>
            <form className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-[30px]">
              {/* Name */}
              <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
                <div className="flex-1">
                  <label className="block text-[#5F758C] text-[13px] mb-5">
                    Name*
                  </label>
                  <input
                    type="text"
                    placeholder="Name.."
                    className="w-full placeholder:text-[#19324D] py-5 px-[30px] border-[1px] border-[#DADADA] outline-none"
                  />
                </div>

                {/* Email */}
                <div className="flex-1">
                  <label className="block text-[#5F758C] text-[13px] mb-5">
                    Email*
                  </label>
                  <input
                    type="email"
                    placeholder="Name.."
                    className="w-full placeholder:text-[#19324D] py-5 px-[30px] border-[1px] border-[#DADADA] outline-none"
                  />
                </div>
              </div>
              {/* Email */}
              <div className="flex-1">
                <label className="block text-[#5F758C] text-[13px] mb-5">
                  Website
                </label>
                <input
                  type="email"
                  placeholder="Enter Your Website..."
                  className="w-full placeholder:text-[#19324D] py-5 px-[30px] border-[1px] border-[#DADADA] outline-none"
                />
              </div>
              {/* Message */}
              <div>
                <label className="block text-[#5F758C] text-[13px] mb-5">
                  Message*
                </label>
                <textarea
                  rows="4"
                  placeholder="Write Your Message"
                  className="w-full placeholder:text-[#19324D] py-5 px-[30px] border-[1px] border-[#DADADA] outline-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button className="w-full bg-[#C4EE18] text-[#19324D] font-medium py-[18px] rounded-b-[2px] rounded-tr-[2px] rounded-tl-[8px] transition cursor-pointer">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
