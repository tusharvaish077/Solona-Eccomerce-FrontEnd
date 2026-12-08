import React from "react";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { HomepageSection } from "../../types/homepage";

interface Props {
  section: HomepageSection;
}

const PromotionBannerSection: React.FC<Props> = ({ section }) => {
  const navigate = useNavigate();
  const config = section.config ?? {};

  if (!config.image) {
    return null;
  }

  const handleClick = () => {
    const url = config.redirectUrl?.trim();
    if (!url) return;
    if (/^https?:\/\//i.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      navigate(url);
    }
  };

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          onClick={config.redirectUrl ? handleClick : undefined}
          role={config.redirectUrl ? "button" : undefined}
          className={`group relative rounded-2xl overflow-hidden shadow-md border border-gray-200/80 ${
            config.redirectUrl ? "cursor-pointer" : ""
          }`}
        >
          <img
            src={config.image}
            alt={config.title || section.title || "Promotion"}
            loading="lazy"
            className="w-full h-56 sm:h-72 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div
            className={`absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6 ${
              config.overlay !== false ? "bg-black/45" : ""
            }`}
          >
            {config.title && (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-2 drop-shadow-xs">
                {config.title}
              </h2>
            )}

            {config.subTitle && (
              <p className="text-sm sm:text-base lg:text-lg text-gray-100 max-w-xl mb-5">
                {config.subTitle}
              </p>
            )}

            {config.buttonText && (
              <span className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm group-hover:bg-teal-50 group-hover:text-teal-800 transition">
                {config.buttonText}
                <ArrowForwardIcon sx={{ fontSize: 16 }} />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionBannerSection;