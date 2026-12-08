import React from "react";
import { Skeleton } from "@mui/material";

const CategoryManagementSkeleton: React.FC = () => {
  return (
    <div className="bg-gray-50/50 min-h-screen py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <Skeleton variant="text" animation="wave" width={240} height={38} />
            <Skeleton variant="text" animation="wave" width={320} height={20} />
          </div>
          <Skeleton
            variant="rectangular"
            animation="wave"
            width={156}
            height={42}
            sx={{ borderRadius: "12px" }}
          />
        </div>

        {/* Filter Bar Skeleton */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row gap-3">
          <Skeleton
            variant="rectangular"
            animation="wave"
            height={40}
            sx={{ flex: 1, borderRadius: "10px" }}
          />
          <Skeleton
            variant="rectangular"
            animation="wave"
            width={200}
            height={40}
            sx={{ borderRadius: "10px" }}
          />
        </div>

        {/* Table Skeleton */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden p-4 space-y-4">
          <div className="grid grid-cols-6 gap-4 pb-2 border-b border-gray-100">
            {Array.from({ length: 6 }).map((_, idx) => (
              <Skeleton key={idx} variant="text" animation="wave" height={22} />
            ))}
          </div>

          {Array.from({ length: 6 }).map((_, rowIdx) => (
            <div
              key={rowIdx}
              className="grid grid-cols-6 gap-4 items-center py-2 border-b border-gray-100 last:border-b-0"
            >
              <Skeleton
                variant="rectangular"
                animation="wave"
                width={44}
                height={44}
                sx={{ borderRadius: "10px" }}
              />
              <Skeleton variant="text" animation="wave" height={22} />
              <Skeleton variant="text" animation="wave" width="70%" height={20} />
              <Skeleton variant="text" animation="wave" width={36} height={20} />
              <Skeleton
                variant="rounded"
                animation="wave"
                width={72}
                height={24}
                sx={{ borderRadius: "999px" }}
              />
              <div className="flex justify-end gap-2">
                <Skeleton variant="circular" animation="wave" width={30} height={30} />
                <Skeleton variant="rounded" animation="wave" width={64} height={28} />
                <Skeleton variant="circular" animation="wave" width={30} height={30} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryManagementSkeleton;