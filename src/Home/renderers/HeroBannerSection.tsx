import React from "react";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { HomepageSection } from "../../types/homepage";

interface Props {
  section: HomepageSection;
}

const HeroBannerSection: React.FC<Props> = ({ section }) => {
  const navigate = useNavigate();
  const config = section.config ?? {};

  const handleCtaClick = () => {
    const url = config.buttonUrl?.trim();
    if (!url) return;
    if (/^https?:\/\//i.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      navigate(url);
    }
  };

  const alignmentClasses =
    config.alignment === "CENTER"
      ? "mx-auto text-center items-center"
      : config.alignment === "RIGHT"
        ? "ml-auto text-right items-end"
        : "mr-auto text-left items-start";

  if (!config.desktopImage && !config.mobileImage) {
    return null;
  }

  return (
    <section className="w-full mb-8">
      <div className="relative overflow-hidden bg-gray-900">
        <picture>
          {config.mobileImage && (
            <source media="(max-width: 768px)" srcSet={config.mobileImage} />
          )}
          <img
            src={config.desktopImage || config.mobileImage}
            alt={config.heading || section.title || "Hero Banner"}
            className="w-full h-[360px] sm:h-[460px] lg:h-[540px] object-cover"
          />
        </picture>

        <div
          className={`absolute inset-0 flex items-center ${
            config.overlay !== false
              ? "bg-gradient-to-r from-black/65 via-black/35 to-black/20"
              : ""
          }`}
        >
          <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12">
            <div
              className={`flex flex-col text-white max-w-xl ${alignmentClasses}`}
            >
              {config.heading && (
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-3 drop-shadow-xs">
                  {config.heading}
                </h1>
              )}

              {config.subHeading && (
                <p className="text-sm sm:text-base lg:text-lg text-gray-100/95 mb-6 leading-relaxed">
                  {config.subHeading}
                </p>
              )}

              {config.buttonText && (
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold text-sm sm:text-base shadow-md hover:bg-teal-50 hover:text-teal-800 transition cursor-pointer"
                >
                  <span>{config.buttonText}</span>
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBannerSection;