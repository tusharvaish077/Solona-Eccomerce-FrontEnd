import React, { useEffect, useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import { Favorite } from "@mui/icons-material";
import { teal } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../types/ProuductTypes";
import { useAppDispatch } from "../../../State/Store";
import { AddProductToWishlist } from "../../../State/customer/wishlistSlice";

const FALLBACK_IMAGE =
  "https://placehold.co/400x500/f3f4f6/9ca3af?text=No+Image";

const ProductCard = ({ item }: { item: Product }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const images = item.images?.length ? item.images : [FALLBACK_IMAGE];
  const categoryId =
    (item as any).categoryId ?? item.category?.categoryId ?? item.category?.id ?? 0;
  const sellerName =
    (item as any).sellerName ??
    item.seller?.businessDetails?.businessName ??
    (item as any).categoryName ??
    "";

  useEffect(() => {
    if (!isHovered || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  const handleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (item.id) {
      dispatch(AddProductToWishlist({ productId: item.id }));
    }
  };

  const handleNavigate = () => {
    const safeTitle = encodeURIComponent(item.title || "product");
    navigate(`/product-details/${categoryId}/${safeTitle}/${item.id}`);
  };

  return (
    <article
      onClick={handleNavigate}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImage(0);
      }}
      className="group bg-white rounded-2xl border border-gray-200/90 overflow-hidden cursor-pointer transition-all duration-200 hover:border-teal-500/50 hover:shadow-md flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
        <img
          src={images[currentImage] || FALLBACK_IMAGE}
          alt={item.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />

        {item.discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-600 text-white shadow-xs">
            {item.discountPercent}% OFF
          </span>
        )}

        <Tooltip title="Add to Wishlist">
          <IconButton
            size="small"
            onClick={handleWishlist}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              backgroundColor: "rgba(255,255,255,0.9)",
              "&:hover": { backgroundColor: "#ffffff" },
            }}
          >
            <Favorite sx={{ fontSize: 18, color: teal[600] }} />
          </IconButton>
        </Tooltip>

        {images.length > 1 && isHovered && (
          <div className="absolute bottom-2 inset-x-0 flex justify-center gap-1">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentImage ? "w-4 bg-teal-600" : "w-1.5 bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
        <div className="space-y-0.5">
          {sellerName && (
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 truncate">
              {sellerName}
            </p>
          )}
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-teal-700 transition-colors">
            {item.title}
          </h3>
        </div>

        <div className="flex items-baseline flex-wrap gap-2 pt-1">
          <span className="text-base font-bold text-gray-900">
            ₹{item.sellingPrice?.toLocaleString("en-IN")}
          </span>
          {item.mrpPrice > item.sellingPrice && (
            <span className="text-xs text-gray-400 line-through">
              ₹{item.mrpPrice?.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;