import React from "react";
import { HomepageSection } from "../../types/homepage";
import StorefrontProductCard from "./StorefrontProductCard";

interface Props {
  section: HomepageSection;
}

const COLUMN_CLASSES: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
  6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
};

const ProductGridSection: React.FC<Props> = ({ section }) => {
  const config = section.config ?? {};
  const products = section.products ?? [];

  if (products.length === 0) {
    return null;
  }

  const cols = Number(config.columns) || 4;
  const gridClass = COLUMN_CLASSES[cols] || COLUMN_CLASSES[4];

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {section.title}
          </h2>
        </div>

        <div className={`grid ${gridClass} gap-4 sm:gap-5`}>
          {products.map((product) => (
            <StorefrontProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGridSection;