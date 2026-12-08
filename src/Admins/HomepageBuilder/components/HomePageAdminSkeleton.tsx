import React from "react";
import { Skeleton } from "@mui/material";

const HomepageAdminSkeleton = () => {
  return (
    <div className="max-w-5xl mx-auto p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton variant="text" animation="wave" width={220} height={38} />
          <Skeleton variant="text" animation="wave" width={300} height={20} />
        </div>
        <Skeleton
          variant="rounded"
          animation="wave"
          width={140}
          height={42}
          sx={{ borderRadius: "12px" }}
        />
      </div>

      <div className="space-y-3.5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-gray-200 p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 flex-1">
              <Skeleton variant="rounded" animation="wave" width={28} height={36} />
              <div className="space-y-2 flex-1">
                <Skeleton variant="text" animation="wave" width="35%" height={24} />
                <Skeleton variant="text" animation="wave" width="22%" height={18} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Skeleton variant="rounded" animation="wave" width={76} height={28} sx={{ borderRadius: "9999px" }} />
              <Skeleton variant="rounded" animation="wave" width={36} height={36} sx={{ borderRadius: "10px" }} />
              <Skeleton variant="rounded" animation="wave" width={36} height={36} sx={{ borderRadius: "10px" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomepageAdminSkeleton;