import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import { HomepageSection } from "../../types/homepage";
import { useAppSelector } from "../../State/Store";

interface Props {
  section: HomepageSection;
}

const getParentId = (cat: any): number | null =>
  cat.parentId ?? cat.parent?.id ?? null;

const CategorySliderSection: React.FC<Props> = ({ section }) => {
  const navigate = useNavigate();
  const config = section.config ?? {};
  const { categories = [] } = useAppSelector((state) => state.category);

  const mode: "ROOTS" | "CHILDREN_OF" | "CUSTOM_PICK" = config.mode || "ROOTS";
  const layoutStyle: "EDITORIAL_CARDS" | "CIRCULAR_TILES" =
    config.layoutStyle || (mode === "ROOTS" ? "EDITORIAL_CARDS" : "CIRCULAR_TILES");

  const displayCategories = useMemo(() => {
    const enabled = categories
      .filter((item: any) => item.enabled !== false)
      .sort((a: any, b: any) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

    let filtered: any[] = [];

    if (mode === "CHILDREN_OF" && config.parentId) {
      const targetParentId = Number(config.parentId);
      filtered = enabled.filter((item: any) => getParentId(item) === targetParentId);
    } else if (mode === "CUSTOM_PICK" && Array.isArray(config.categoryIds)) {
      const byId = new Map(enabled.map((item: any) => [item.id, item]));
      // Preserve the exact order the admin picked
      filtered = config.categoryIds
        .map((id: any) => byId.get(Number(id)))
        .filter(Boolean);
    } else {
      filtered = enabled.filter((item: any) => getParentId(item) === null);
    }

    const limit = Number(config.limit);
    return limit > 0 ? filtered.slice(0, limit) : filtered;
  }, [categories, mode, config.parentId, config.categoryIds, config.limit]);

  if (displayCategories.length === 0) {
    return null;
  }

  const handleCategoryClick = (cat: any) => {
    navigate(`/products/${cat.categoryId || cat.id}`);
  };

  // Match grid columns to item count so 4 root categories never leave empty space
  const editorialGridClass =
    displayCategories.length <= 2
      ? "grid-cols-1 sm:grid-cols-2"
      : displayCategories.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : "grid-cols-2 lg:grid-cols-4";

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {section.title}
          </h2>
        </div>

        {layoutStyle === "EDITORIAL_CARDS" ? (
          <div className={`grid ${editorialGridClass} gap-4 sm:gap-5`}>
            {displayCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className="group relative aspect-[4/5] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-gray-900 text-left shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-teal-700 to-teal-950 flex items-center justify-center text-white/30">
                    <CategoryOutlinedIcon sx={{ fontSize: 56 }} />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {config.showCategoryName !== false && (
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                        {cat.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-200 mt-1 group-hover:translate-x-0.5 transition-transform">
                        Explore
                        <ArrowForwardIcon sx={{ fontSize: 13 }} />
                      </span>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 sm:gap-5">
            {displayCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className="group flex flex-col items-center gap-2.5 text-center cursor-pointer"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-teal-50 border-2 border-gray-200 overflow-hidden flex items-center justify-center shadow-2xs transition-all duration-200 group-hover:border-teal-600 group-hover:shadow-md group-hover:-translate-y-0.5">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <CategoryOutlinedIcon
                      sx={{ fontSize: 30, color: "#0f766e" }}
                    />
                  )}
                </div>

                {config.showCategoryName !== false && (
                  <span className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-teal-700 transition-colors line-clamp-2">
                    {cat.name}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySliderSection;