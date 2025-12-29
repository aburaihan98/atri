import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/marketingAgency/images/logo/logo-for-marketing-agency.png";

// Sample background images - replace with your actual images
const BannerImage =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=80";

const navItem = [
  {
    name: "Home",
    path: "/",
    submenu: [
      { name: "Digital Agency", path: "/" },
      { name: "Business Consulting", path: "/business-consulting" },
      { name: "Marketing Agency", path: "/marketing-agency" },
    ],
  },
  {
    name: "Service",
    path: "/service",
  },
  { name: "About Us", path: "/about-us" },
  {
    name: "Pages",
    submenu: [
      { name: "News & Blog", path: "/news-blog" },
      { name: "Our Projects", path: "/our-projects" },
      { name: "Our Team", path: "/team" },
      { name: "Terms Condition", path: "/terms-condition" },
      { name: "Our Privacy Policy", path: "/privacy-policy" },
      { name: "FAQ", path: "/faq" },
      { name: "Testimonial", path: "/testimonial" },
      { name: "Error", path: "/error" },
    ],
  },
  { name: "Pricing", path: "/pricing" },
  { name: "Contact", path: "/contact-us" },
];

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  return (
    <nav className="text-white relative">
      <div className="flex justify-between items-center py-4 sm:py-5 lg:py-7 px-4 sm:px-6 lg:px-10">
        <Link to="/">
          <div className="w-[70px] h-5 sm:w-20 sm:h-[23px] lg:w-[93px] lg:h-[27px]">
            <img src={Logo} alt="ATRI" />
          </div>
        </Link>
        <div className="hidden lg:block">
          <ul className="flex items-center gap-[30px]">
            {navItem?.map((item, index) => (
              <li
                key={index}
                className="relative group text-white flex items-center gap-[5px] hover:text-[#C4EE18] cursor-pointer"
              >
                {item.path ? (
                  <Link to={item.path}>{item.name}</Link>
                ) : (
                  <span>{item.name}</span>
                )}

                {item.submenu && (
                  <svg
                    className="w-4 h-4 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                )}

                {/* DESKTOP SUBMENU */}
                {item.submenu && (
                  <ul className="absolute top-full left-0 mt-4 bg-white text-black rounded-md shadow-lg min-w-[220px] z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.submenu.map((sub, i) => (
                      <li key={i} className="px-4 py-2 hover:bg-gray-100">
                        <Link to={sub.path}>{sub.name}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 lg:gap-[30px]">
          <div className="hidden md:flex items-center gap-2.5">
            <div className="w-[45px] h-[45px] bg-[#C4EE18] rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-sm text-white">Call Us</p>
              <p className="text-lg font-semibold text-white">012 4657 999</p>
            </div>
          </div>

          <button className="hidden sm:flex items-center bg-[#C4EE18] text-black font-bold py-2.5 px-4 rounded-tl-lg rounded-tr-[2px] rounded-b-[2px] cursor-pointer hover:bg-[#b5d916] transition-colors">
            <span className="mr-2.5 font-medium">Let's Talk</span>
            <div className="w-6 h-6 bg-white text-[#C4EE18] rounded-[1px] flex items-center justify-center">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </div>
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-[34px] h-[34px] flex items-center justify-center"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden my-3 px-3 sm:px-5">
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
            <ul className="py-2 max-h-[50vh] overflow-y-auto">
              {navItem?.map((item, index) => (
                <li
                  key={index}
                  className="text-[#19324D] px-6 py-3 hover:bg-gray-50 hover:text-[#C4EE18] cursor-pointer transition-colors"
                >
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() =>
                      setOpenSubmenu(openSubmenu === index ? null : index)
                    }
                  >
                    {item.path ? (
                      <Link to={item.path}>{item.name}</Link>
                    ) : (
                      <span>{item.name}</span>
                    )}

                    {item.submenu && <span>▾</span>}
                  </div>

                  {/* MOBILE SUBMENU */}
                  {item.submenu && openSubmenu === index && (
                    <ul className="pl-4 mt-2 space-y-3">
                      {item.submenu.map((sub, i) => (
                        <li
                          onClick={(e) => e.stopPropagation()}
                          key={i}
                          className="text-sm text-gray-600 cursor-pointer "
                        >
                          <Link to={sub.path}>{sub.name}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
}
export default NavBar;
