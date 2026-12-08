import React from "react";
import { useNavigate } from "react-router-dom";
import { HomepageSection } from "../../types/homepage";

interface Props {
  section: HomepageSection;
}

const BrandSliderSection: React.FC<Props> = ({ section }) => {
  const navigate = useNavigate();
  const config = section.config ?? {};

  const brands: string[] = Array.isArray(config.brandIds)
    ? config.brandIds.filter(Boolean)
    : typeof config.brandIds === "string"
      ? config.brandIds
          .split(",")
          .map((b: string) => b.trim())
          .filter(Boolean)
      : [];

  if (brands.length === 0) {
    return null;
  }

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
          {section.title}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => navigate(`/search?q=${encodeURIComponent(brand)}`)}
              className="group bg-white rounded-2xl border border-gray-200 p-5 flex flex-col items-center justify-center gap-2.5 text-center transition-all duration-200 hover:border-teal-500/60 hover:shadow-md cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-gray-100 text-gray-800 font-bold text-base flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                {brand.charAt(0).toUpperCase()}
              </div>

              {config.showBrandName !== false && (
                <span className="font-semibold text-sm text-gray-800 group-hover:text-teal-700 transition-colors truncate max-w-full">
                  {brand}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSliderSection;