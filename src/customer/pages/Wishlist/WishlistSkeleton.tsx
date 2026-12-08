import React from 'react';
import { Skeleton } from '@mui/material';

const WishlistCardSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col">
    <Skeleton
      variant="rectangular"
      animation="wave"
      sx={{ width: '100%', aspectRatio: '3 / 4', height: 'auto' }}
    />
    <div className="p-3.5 space-y-2">
      <Skeleton variant="text" animation="wave" width="40%" height={16} />
      <Skeleton variant="text" animation="wave" width="90%" height={20} />
      <div className="flex items-center gap-2 pt-1">
        <Skeleton variant="text" animation="wave" width="35%" height={22} />
        <Skeleton variant="text" animation="wave" width="25%" height={18} />
      </div>
    </div>
  </div>
);

const WishlistSkeleton = () => {
  return (
    <div className="bg-gray-50/50 min-h-screen py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="mb-8 space-y-2">
          <Skeleton variant="text" animation="wave" width={180} height={36} />
          <Skeleton variant="text" animation="wave" width={110} height={20} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {Array.from({ length: 10 }).map((_, idx) => (
            <WishlistCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistSkeleton;