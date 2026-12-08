import React, { useRef } from "react";
import { IconButton } from "@mui/material";
import { teal } from "@mui/material/colors";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { HomepageSection } from "../../types/homepage";
import StorefrontProductCard from "./StorefrontProductCard";

interface Props {
  section: HomepageSection;
}

const ProductCarouselSection: React.FC<Props> = ({ section }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const products = section.products ?? [];

  if (products.length === 0) {
    return null;
  }

  const scrollByAmount = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between mb-6 gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {section.title}
          </h2>

          <div className="hidden sm:flex items-center gap-2">
            <IconButton
              size="small"
              onClick={() => scrollByAmount("left")}
              aria-label="Scroll left"
              sx={{
                border: "1px solid #e5e7eb",
                backgroundColor: "#ffffff",
                "&:hover": { backgroundColor: teal[50], color: teal[700] },
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => scrollByAmount("right")}
              aria-label="Scroll right"
              sx={{
                border: "1px solid #e5e7eb",
                backgroundColor: "#ffffff",
                "&:hover": { backgroundColor: teal[50], color: teal[700] },
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[180px] sm:w-[220px] lg:w-[240px] shrink-0 snap-start"
            >
              <StorefrontProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCarouselSection;