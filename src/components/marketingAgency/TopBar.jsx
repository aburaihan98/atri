import React from "react";
import { Link } from "react-router-dom";
import M1 from "../../assets/marketingAgency/icon/email.png";
import C1 from "../../assets/marketingAgency/icon/call.png";

export default function TopBar() {
  return (
    <div>
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#172d46] text-white py-2 md:py-3 lg:py-5 xl:py-5 px-4 md:px-8">
        <div className="max-w-[1920px] mx-auto flex items-center justify-between">
          <div className=" hidden md:flex items-center gap-2">
            <span className="text-gray-300">Consult With Advisor?</span>
            <Link
              to="/route"
              className="text-primary hover:underline font-medium"
            >
              Click Now
            </Link>
          </div>
          <div className="w-full md:w-auto py-2 md:py-3 lg:py-0 flex items-center justify-between gap-4 md:gap-5 lg:gap-6">
            <div className="flex items-center justify-center gap-2">
              <img
                src={M1}
                alt="Mail Icon"
                className="w-4 h-4 md:w-5 md:h-5 "
              />
              <span>info@atriatrix.com</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <img src={C1} alt="Call Icon" className="w-4 h-4 md:w-5 md:h-5" />
              <span>(+91) 4557 859</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
