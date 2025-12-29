import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import BusinessConsulting from "../app/page/businessConsulting/BusinessConsulting";
import MarketingAgency from "../app/page/marketingAgency/MarketingAgency";
import DigitalAgency from "../app/page/digitalAgency/DigitalAgency";
import AboutUs from "../app/page/aboutus/AboutUs";
import Service from "../app/page/service/Service";
import ContactUsPage from "../app/page/contactUs/ContactUs";
import Pricing from "../app/page/pricing/Pricing";
import OurProject from "../app/page/ourProject/OurProject";
import TeamPage from "../app/page/team/Team";
import FAQ from "../app/page/faq/FAQ";
import TestimonialPage from "../app/page/testimonial/Testimonial";
import ErrorPage from "../app/page/errorPage/ErrorPage";
import TermsConditionPage from "../app/page/termsCondition/TermsCondition";
import PrivacyPolicyPage from "../app/page/ourPrivacy/OurPrivacy";
import ServiceDetails from "../app/page/service/ServiceDetails";
import NewsBlogPage from "../app/page/newsBlog/NewsBlog";
import NewsBlogDetails from "../app/page/newsBlog/NewsBlogDetails";
import ProjectDetails from "../app/page/ourProject/ProjectDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <DigitalAgency />,
      },
      {
        path: "/business-consulting",
        element: <BusinessConsulting />,
      },
      {
        path: "/marketing-agency",
        element: <MarketingAgency />,
      },
      {
        path: "/service",
        element: <Service />,
      },
      {
        path: "/service/:id",
        element: <ServiceDetails />,
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/pricing",
        element: <Pricing />,
      },
      {
        path: "/news-blog",
        element: <NewsBlogPage />,
      },
      {
        path: "/news-blog/:id",
        element: <NewsBlogDetails />,
      },
      {
        path: "/contact-us",
        element: <ContactUsPage />,
      },
      {
        path: "/our-projects",
        element: <OurProject />,
      },
      {
        path: "/our-projects/:id",
        element: <ProjectDetails />,
      },
      {
        path: "/team",
        element: <TeamPage />,
      },
      {
        path: "/faq",
        element: <FAQ />,
      },

      {
        path: "/testimonial",
        element: <TestimonialPage />,
      },
      {
        path: "/terms-condition",
        element: <TermsConditionPage />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicyPage />,
      },
      {
        path: "/error",
        element: <ErrorPage />,
      },
    ],
  },
]);
