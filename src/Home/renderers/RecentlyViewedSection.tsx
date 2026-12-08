import React from "react";
import { Button } from "@mui/material";
import { teal } from "@mui/material/colors";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { HomepageSection } from "../../types/homepage";
import StorefrontProductCard from "./StorefrontProductCard";

interface Props {
  section: HomepageSection;
}

const RecentlyViewedSection: React.FC<Props> = ({ section }) => {
  const navigate = useNavigate();
  const config = section.config ?? {};
  const products = section.products ?? [];

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between mb-6 gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {section.title}
          </h2>

          {config.showViewAll && (
            <Button
              size="small"
              endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
              onClick={() => navigate("/products")}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                color: teal[700],
                "&:hover": { backgroundColor: teal[50] },
              }}
            >
              View All
            </Button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {products.map((product) => (
            <StorefrontProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewedSection;