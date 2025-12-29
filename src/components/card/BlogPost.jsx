import { Link } from "react-router-dom";
import Featured1 from "../../assets/digitalAgency/image/blog/B1.png";
import Featured2 from "../../assets/blog/business-meeting.jpg";
import Featured3 from "../../assets/blog/businessman-partner.jpg";
import Blog1 from "../../assets/digitalAgency/image/blog/B2.png";
import Blog2 from "../../assets/blog/blog-2.png";
import Blog3 from "../../assets/blog/blog-3.png";
import Blog4 from "../../assets/blog/blog-4.png";
import Blog5 from "../../assets/blog/blog-5.png";
import Blog6 from "../../assets/blog/blog-6.png";
import B3 from "../../assets/digitalAgency/image/blog/B3.png";
import A1 from "../../assets/digitalAgency/icons/arrow/A1.png";
import A2 from "../../assets/digitalAgency/icons/arrow/A2.png";

const blogPosts = [
  // Featured posts
  {
    id: 1,
    image: Featured1,
    date: "15 January 2025",
    title:
      "Creativity Meets Knowledge, Ideas Meet Action, Innovation Meets Inspiration, Right Here on Our Blog",
    featured: true,
  },
  {
    id: 2,
    image: Featured2,
    date: "16 January 2025",
    title: "From Creative Concepts to Strategy, Explore What Drives Success.",
    featured: true,
  },
  {
    id: 3,
    image: Featured3,
    date: "17 January 2025",
    title: "Explore Ideas, Trends, and Strategies Shaping the Digital Future",
    featured: true,
  },
  // Non-featured posts
  {
    id: 4,
    image: Blog1,
    date: "18 January 2025",
    title: "Unlocking the Secrets of Digital Marketing for Modern Businesses",
    featured: false,
  },
  {
    id: 5,
    image: Blog2,
    date: "19 January 2025",
    title: "Design Thinking and Creative Solutions for Every Challenge",
    featured: false,
  },
  {
    id: 6,
    image: Blog3,
    date: "20 January 2025",
    title: "How Innovation Drives Growth and Inspires New Ideas",
    featured: false,
  },
  {
    id: 7,
    image: Blog4,
    date: "21 January 2025",
    title: "Maximizing ROI with Creative Campaigns and Analytics",
    featured: false,
  },
  {
    id: 8,
    image: Blog5,
    date: "22 January 2025",
    title: "Digital Storytelling: Crafting Narratives That Connect",
    featured: false,
  },
  {
    id: 9,
    image: Blog6,
    date: "23 January 2025",
    title: "Trends in UX/UI to Watch for in 2025",
    featured: false,
  },
];

export default function BlogPost() {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <section className="">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
          {/* Featured Post - Left Side */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
            {featuredPosts.map((post, index) => (
              <Link to={`/news-blog/${post.id}`} key={post.id}>
                <div
                  key={index}
                  className="group cursor-pointer bg-white p-4 sm:p-5"
                  style={{ paddingBottom: "40px" }}
                >
                  <div className="relative overflow-hidden mb-6 sm:mb-8 lg:mb-10 h-[220px] sm:h-[250px] lg:h-[267px]">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300 "
                    />
                  </div>
                  <p className="text-xs sm:text-sm mb-3 sm:mb-4 lg:mb-5 text-gray-600">
                    {post.date}
                  </p>
                  <h3 className="text-slate-800 text-lg sm:text-xl lg:text-[1.5rem] mb-5 sm:mb-6 lg:mb-7 font-medium leading-relaxed">
                    {post.title}
                  </h3>
                  <div className="relative w-7 h-7 sm:w-8 sm:h-8">
                    {/* Default Icon */}
                    <img
                      src={A1}
                      alt="Arrow Icon"
                      className="absolute inset-0 w-full h-full transition-opacity duration-300 group-hover:opacity-0"
                    />
                    {/* Hover Icon */}
                    <img
                      src={A2}
                      alt="Arrow Icon Hover"
                      className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {/* Regular Posts - Right Side */}
          <div className="grid grid-rows-2 gap-4 sm:gap-5 lg:gap-6">
            {regularPosts.map((post) => (
              <Link to={`/news-blog/${post.id}`} key={post.id}>
                <div
                  key={post.id}
                  className=" bg-white group cursor-pointer flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-10 p-4 sm:p-5 bg-whites"
                >
                  <div className="relative w-full sm:w-[160px] lg:w-[200px] h-[200px] sm:h-[180px] lg:h-[220px] overflow-hidden flex-shrink-0">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className=" w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                    />
                  </div>
                  <div className="flex flex-col justify-center flex-1">
                    <p className=" text-xs sm:text-sm mb-3 sm:mb-4 lg:mb-5 text-gray-600">
                      {post.date}
                    </p>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-slate-800 text-base sm:text-lg lg:text-[1.5rem] font-medium leading-snug  transition-colors mb-5 sm:mb-6 lg:mb-8">
                        {post.title}
                      </h3>
                    </div>
                    <div className="relative w-8 h-8">
                      {/* Default Icon */}
                      <img
                        src={A1}
                        alt="Arrow Icon"
                        className="absolute inset-0 w-full h-full transition-opacity duration-300 group-hover:opacity-0"
                      />
                      {/* Hover Icon */}
                      <img
                        src={A2}
                        alt="Arrow Icon Hover"
                        className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
