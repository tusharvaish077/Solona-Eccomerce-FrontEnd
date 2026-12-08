import React from "react";
import { useNavigate } from "react-router-dom";
import { HomepageSection } from "../../types/homepage";

interface Props {
  section: HomepageSection;
}

const OfferStripSection: React.FC<Props> = ({ section }) => {
  const navigate = useNavigate();
  const config = section.config ?? {};

  if (config.enabled === false || !config.text) {
    return null;
  }

  const handleClick = () => {
    const link = config.link?.trim();
    if (!link) return;
    if (/^https?:\/\//i.test(link)) {
      window.open(link, "_blank", "noopener,noreferrer");
    } else {
      navigate(link);
    }
  };

  return (
    <section
      onClick={config.link ? handleClick : undefined}
      role={config.link ? "button" : undefined}
      className={`py-2.5 px-4 transition-opacity ${
        config.link ? "cursor-pointer hover:opacity-95" : ""
      }`}
      style={{
        backgroundColor: config.backgroundColor || "#00796b",
        color: config.textColor || "#ffffff",
      }}
    >
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-wide">
          {config.text}
        </p>
      </div>
    </section>
  );
};

export default OfferStripSection;