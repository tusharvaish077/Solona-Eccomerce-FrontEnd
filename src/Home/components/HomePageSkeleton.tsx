import React from "react";
import { Skeleton } from "@mui/material";

export const SectionFallbackSkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-5">
    <Skeleton variant="text" animation="wave" width={220} height={36} />
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
      {Array.from({ length: 5 }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
        >
          <Skeleton
            variant="rectangular"
            animation="wave"
            sx={{ width: "100%", height: 210 }}
          />
          <div className="p-3.5 space-y-2">
            <Skeleton variant="text" animation="wave" width="85%" height={20} />
            <Skeleton variant="text" animation="wave" width="45%" height={18} />
            <Skeleton variant="text" animation="wave" width="60%" height={22} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const HomepageSkeleton = () => {
  return (
    <div className="bg-gray-50/40 min-h-screen pb-16">
      {/* Offer Strip Skeleton */}
      <Skeleton
        variant="rectangular"
        animation="wave"
        sx={{ width: "100%", height: 42 }}
      />

      {/* Hero Banner Skeleton */}
      <div className="w-full mb-8">
        <Skeleton
          variant="rectangular"
          animation="wave"
          className="w-full h-[360px] sm:h-[460px] lg:h-[520px]"
        />
      </div>

      {/* Category Slider Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-5">
        <Skeleton variant="text" animation="wave" width={200} height={34} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton
              key={idx}
              variant="rounded"
              animation="wave"
              height={120}
              sx={{ borderRadius: "16px" }}
            />
          ))}
        </div>
      </div>

      {/* Product Carousel / Grid Skeleton */}
      <SectionFallbackSkeleton />

      {/* Promotion Banner Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
        <Skeleton
          variant="rounded"
          animation="wave"
          height={240}
          sx={{ borderRadius: "16px" }}
        />
      </div>
    </div>
  );
};

export default HomepageSkeleton;