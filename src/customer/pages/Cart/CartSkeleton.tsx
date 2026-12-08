import React from 'react';
import { Divider, Skeleton } from '@mui/material';

const CartItemSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
    <div className="flex gap-4 sm:gap-5">
      <Skeleton
        variant="rounded"
        animation="wave"
        width={96}
        height={116}
        sx={{ borderRadius: '12px', flexShrink: 0 }}
      />
      <div className="flex-1 space-y-2.5">
        <Skeleton variant="text" animation="wave" width="30%" height={18} />
        <Skeleton variant="text" animation="wave" width="75%" height={24} />
        <div className="flex gap-2 pt-1">
          <Skeleton variant="rounded" animation="wave" width={64} height={24} />
          <Skeleton variant="rounded" animation="wave" width={72} height={24} />
        </div>
        <Skeleton variant="text" animation="wave" width="45%" height={18} />
      </div>
    </div>
    <Divider />
    <div className="flex items-center justify-between pt-1">
      <Skeleton
        variant="rounded"
        animation="wave"
        width={120}
        height={36}
        sx={{ borderRadius: '10px' }}
      />
      <Skeleton variant="text" animation="wave" width={80} height={28} />
    </div>
  </div>
);

const CartSkeleton = () => {
  return (
    <div className="bg-gray-50/50 min-h-screen py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header Skeleton */}
        <div className="mb-8 space-y-2">
          <Skeleton variant="text" animation="wave" width={180} height={36} />
          <Skeleton variant="text" animation="wave" width={120} height={20} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            <CartItemSkeleton />
            <CartItemSkeleton />
            <CartItemSkeleton />
          </div>

          {/* Right: Coupon & Pricing Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
              <Skeleton variant="text" animation="wave" width="45%" height={24} />
              <div className="flex gap-2">
                <Skeleton
                  variant="rounded"
                  animation="wave"
                  height={40}
                  sx={{ flex: 1, borderRadius: '10px' }}
                />
                <Skeleton
                  variant="rounded"
                  animation="wave"
                  width={76}
                  height={40}
                  sx={{ borderRadius: '10px' }}
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3.5">
              <Skeleton variant="text" animation="wave" width="50%" height={24} />
              <div className="space-y-2.5 pt-1">
                <div className="flex justify-between">
                  <Skeleton variant="text" animation="wave" width="35%" />
                  <Skeleton variant="text" animation="wave" width="20%" />
                </div>
                <div className="flex justify-between">
                  <Skeleton variant="text" animation="wave" width="40%" />
                  <Skeleton variant="text" animation="wave" width="20%" />
                </div>
                <div className="flex justify-between">
                  <Skeleton variant="text" animation="wave" width="30%" />
                  <Skeleton variant="text" animation="wave" width="18%" />
                </div>
              </div>
              <Divider />
              <div className="flex justify-between pt-1">
                <Skeleton variant="text" animation="wave" width="35%" height={28} />
                <Skeleton variant="text" animation="wave" width="25%" height={28} />
              </div>
              <Skeleton
                variant="rounded"
                animation="wave"
                height={46}
                sx={{ borderRadius: '12px', mt: 1 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartSkeleton;