import backgroundImg from "../../assets/businessConsulting/image/news-bg.png";
import videoIcon from "../../assets/businessConsulting/icon/video-icon.png";
import MarqueeBanner from "../shared/MarqueeBanner";
import { useState } from "react";

export default function News() {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <section className="relative max-w-[1920px] mx-auto bg-[#fefff9] overflow-hidden">
      <div className=" relative">
        {/* Background Image */}
        <img
          src={backgroundImg}
          alt="background image"
          className="w-full h-auto object-cover"
        />

        {/* Overlay Layer */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Video Icon Center */}
        <div
          onClick={() => setOpenVideo(true)}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24  rounded-full flex items-center justify-center bg-primary shadow-xl cursor-pointer z-10"
        >
          <img
            src={videoIcon}
            alt="video icon"
            className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10"
          />
        </div>

        {/* Business Strategy News Slide Text */}
        <div className="absolute bottom-0 bg-transparent text-white z-10 w-full">
          <MarqueeBanner transparent={true} />
        </div>
      </div>
      {/* ================= MODAL ================= */}
      {openVideo && (
        <div
          className="fixed inset-0 md:items-start lg:items-start md:pt-36 lg:pt-36  bg-black/70 flex items-center justify-center z-50"
          onClick={() => setOpenVideo(false)}
        >
          <div
            className="bg-white rounded-lg w-[90%] md:w-[80%] lg:w-[800px] p-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setOpenVideo(false)}
              className="absolute -top-3 -right-3 bg-black text-white w-8 h-8 rounded-full cursor-pointer"
            >
              ✕
            </button>

            {/* YouTube Video */}
            <div className="aspect-video">
              <iframe
                className="w-full h-full rounded-md"
                src="https://www.youtube.com/embed/vquNo3S5eYI"
                title="YouTube video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
