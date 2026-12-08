import React from 'react';
import { Divider, Skeleton } from '@mui/material';

const ProductDetailsSkeleton = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Gallery Skeleton */}
          <section className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 sm:w-20 shrink-0">
              {Array.from({ length: 4 }).map((_, idx) => (
                <Skeleton
                  key={idx}
                  variant="rounded"
                  animation="wave"
                  className="w-16 h-20 sm:w-20 sm:h-24 shrink-0"
                  sx={{ borderRadius: '12px' }}
                />
              ))}
            </div>

            <div className="flex-1">
              <Skeleton
                variant="rounded"
                animation="wave"
                className="w-full h-[420px] sm:h-[540px] lg:h-[600px]"
                sx={{ borderRadius: '16px' }}
              />
            </div>
          </section>

          {/* Right: Product Info Skeleton */}
          <section className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <Skeleton variant="text" animation="wave" width="30%" height={20} />
              <Skeleton variant="text" animation="wave" width="85%" height={36} />
              <Skeleton variant="text" animation="wave" width="60%" height={36} />
              <Skeleton
                variant="rounded"
                animation="wave"
                width={150}
                height={34}
                sx={{ borderRadius: '9999px', mt: 1 }}
              />
            </div>

            <Divider />

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <Skeleton variant="text" animation="wave" width={110} height={42} />
                <Skeleton variant="text" animation="wave" width={70} height={28} />
                <Skeleton
                  variant="rounded"
                  animation="wave"
                  width={72}
                  height={24}
                  sx={{ borderRadius: '9999px' }}
                />
              </div>
              <Skeleton variant="text" animation="wave" width="55%" height={18} />
            </div>

            {/* Sizes */}
            <div className="space-y-2.5">
              <Skeleton variant="text" animation="wave" width={90} height={18} />
              <div className="flex gap-2.5">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton
                    key={idx}
                    variant="rounded"
                    animation="wave"
                    width={48}
                    height={40}
                    sx={{ borderRadius: '12px' }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-2.5">
              <Skeleton variant="text" animation="wave" width={80} height={18} />
              <Skeleton
                variant="rounded"
                animation="wave"
                width={136}
                height={42}
                sx={{ borderRadius: '12px' }}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Skeleton
                variant="rounded"
                animation="wave"
                height={52}
                sx={{ flex: 1, borderRadius: '12px' }}
              />
              <Skeleton
                variant="rounded"
                animation="wave"
                height={52}
                sx={{ flex: 1, borderRadius: '12px' }}
              />
            </div>

            {/* Trust Highlights */}
            <Skeleton
              variant="rounded"
              animation="wave"
              height={120}
              sx={{ borderRadius: '16px' }}
            />

            {/* Description */}
            <div className="space-y-2 pt-2">
              <Skeleton variant="text" animation="wave" width={130} height={22} />
              <Skeleton variant="text" animation="wave" width="100%" height={18} />
              <Skeleton variant="text" animation="wave" width="95%" height={18} />
              <Skeleton variant="text" animation="wave" width="75%" height={18} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;