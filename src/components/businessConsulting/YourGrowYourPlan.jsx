import React, { useState } from "react";
import Button from "../button/Button";
import { ChevronRight } from "lucide-react";
import YourGrowYourPlanCard from "../card/YourGrowYourPlanCard";
import TopHeading from "./Top_Heading";

const PricingPlans = [
  // 🔹 MONTHLY PLANS
  {
    planName: "Starter Plan",
    price: "$350",
    period: "Month",
    billing: "monthly",
    features: [
      "SEO Optimization",
      "Social Media Marketing (2 Platforms)",
      "Pay-Per-Click Ads (Basic)",
      "Email Marketing",
      "Data Recovery",
      "Server Maintenance",
      "24/7 Dedicated Support System",
    ],
  },
  {
    planName: "Growth Plan",
    price: "$699",
    period: "Month",
    billing: "monthly",
    features: [
      "Advanced SEO Optimization",
      "Social Media Marketing (4 Platforms)",
      "Pay-Per-Click Ads (Standard)",
      "Email Marketing Automation",
      "Analytics & Reporting",
      "Server Maintenance",
      "Priority Support",
    ],
  },
  {
    planName: "Premium Plan",
    price: "$999",
    period: "Month",
    billing: "monthly",
    features: [
      "Full SEO Suite",
      "Social Media Marketing (All Platforms)",
      "Pay-Per-Click Ads (Advanced)",
      "Email Marketing Campaigns",
      "Conversion Optimization",
      "Dedicated Account Manager",
      "24/7 Premium Support",
    ],
  },

  // 🔹 YEARLY PLANS
  {
    planName: "Starter Plan",
    price: "$3,500",
    period: "Year",
    billing: "yearly",
    features: [
      "SEO Optimization",
      "Social Media Marketing (2 Platforms)",
      "Pay-Per-Click Ads (Basic)",
      "Email Marketing",
      "Data Recovery",
      "Server Maintenance",
      "24/7 Dedicated Support System",
    ],
  },
  {
    planName: "Platinum Plan",
    price: "$6,999",
    period: "Year",
    billing: "yearly",
    features: [
      "Advanced SEO Optimization",
      "Social Media Marketing (4 Platforms)",
      "Pay-Per-Click Ads (Standard)",
      "Email Marketing Automation",
      "Analytics & Reporting",
      "Performance Monitoring",
      "Priority Support",
    ],
  },
  {
    planName: "Enterprise Plan",
    price: "$9,999",
    period: "Year",
    billing: "yearly",
    features: [
      "Enterprise SEO Strategy",
      "Omnichannel Marketing",
      "Unlimited PPC Campaigns",
      "Advanced Email Funnels",
      "Business Intelligence Reports",
      "Dedicated Growth Team",
      "24/7 Enterprise Support",
    ],
  },
];

export default function YourGrowYourPlan({ cardBorder, priceBorder }) {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section className="Container relative bg-[#FAFAFA]">
      <div className="">
        <div className="">
          <div className="">
            <div className="flex justify-between flex-col lg:flex-row gap-6 b-6 md:mb-8 lg:mb-12 2xl:mb-[60px]">
              <TopHeading
                title="YOUR GROW, YOUR PLAN"
                heading="Creative Solution For Every"
                highlight={
                  <>
                    {" "}
                    <br className=" hidden lg:block" /> Budget
                  </>
                }
                paragraph={
                  <>
                    You are a startup looking to launch with impact or an
                    established brand <br className=" hidden lg:block" /> aiming
                    to scale, our packages are designed to deliver creativity
                  </>
                }
              />
              <div className="flex flex-col items-end justify-end">
                <Button title="View All Work" />
                <div className="flex items-center justify-end gap-4 mt-6 sm:mt-8 lg:mt-[30px]">
                  <span
                    className={`text-sm font-medium transition-colors ${
                      !isYearly ? "text-slate-800" : "text-slate-400"
                    }`}
                  >
                    Monthly
                  </span>
                  <button
                    onClick={() => setIsYearly(!isYearly)}
                    className="relative w-12 h-6 sm:w-14 sm:h-7 rounded-full bg-white border border-primary transition-colors duration-300 cursor-pointer"
                    aria-label="Toggle billing period"
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 sm:w-5 sm:h-5 bg-primary rounded-full shadow-sm transition-transform duration-300 flex items-center justify-center ${
                        isYearly
                          ? "translate-x-6 sm:translate-x-8"
                          : "translate-x-1"
                      }`}
                    >
                      <ChevronRight
                        className={`w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-300 ${
                          isYearly ? "rotate-0" : "rotate-180"
                        }`}
                      />
                    </span>
                  </button>
                  <span
                    className={`text-sm font-medium transition-colors ${
                      isYearly ? "text-slate-800" : "text-slate-400"
                    }`}
                  >
                    Yearly
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-10 sm:mt-12 lg:mt-[60px]">
          {PricingPlans.filter((plan) =>
            isYearly ? plan.billing === "yearly" : plan.billing === "monthly"
          ).map((plan) => (
            <YourGrowYourPlanCard
              key={plan.planName}
              plan={plan}
              cardBorder={cardBorder}
              priceBorder={priceBorder}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
