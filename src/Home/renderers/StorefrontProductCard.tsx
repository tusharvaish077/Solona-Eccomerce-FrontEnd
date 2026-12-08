import React from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../../types/homepage";

interface Props {
  product: Product;
  accent?: "teal" | "sale";
  showDiscountBadge?: boolean;
}

const FALLBACK_IMAGE =
  "https://placehold.co/400x500/f3f4f6/9ca3af?text=No+Image";

const StorefrontProductCard: React.FC<Props> = ({
  product,
  accent = "teal",
  showDiscountBadge = true,
}) => {
  const navigate = useNavigate();

  const handleOpenProduct = () => {
    const safeTitle = encodeURIComponent(product.title || "product");
    navigate(`/product-details/${product.categoryId ?? 0}/${safeTitle}/${product.id}`);
  };

  const isSale = accent === "sale";
  const imageSrc = product.images?.[0] || FALLBACK_IMAGE;

  return (
    <article
      onClick={handleOpenProduct}
      className="group bg-white rounded-2xl border border-gray-200/90 overflow-hidden cursor-pointer transition-all duration-200 hover:border-teal-500/50 hover:shadow-md flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
        <img
          src={imageSrc}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />

        {showDiscountBadge && product.discountPercent > 0 && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide shadow-xs ${
              isSale
                ? "bg-red-600 text-white"
                : "bg-teal-600 text-white"
            }`}
          >
            {product.discountPercent}% OFF
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
        <div className="space-y-0.5">
          {product.categoryName && (
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 truncate">
              {product.categoryName}
            </p>
          )}
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-teal-700 transition-colors">
            {product.title}
          </h3>
        </div>

        <div className="flex items-baseline flex-wrap gap-2 pt-1">
          <span
            className={`text-base font-bold ${
              isSale ? "text-red-600" : "text-gray-900"
            }`}
          >
            ₹{product.sellingPrice?.toLocaleString("en-IN")}
          </span>

          {product.mrpPrice > product.sellingPrice && (
            <span className="text-xs text-gray-400 line-through">
              ₹{product.mrpPrice?.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default StorefrontProductCard;