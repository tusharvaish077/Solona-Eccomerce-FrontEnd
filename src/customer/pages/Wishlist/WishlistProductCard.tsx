import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Close, Inventory2Outlined } from '@mui/icons-material';
import { CircularProgress, IconButton, Tooltip } from '@mui/material';
import { teal } from '@mui/material/colors';
import { Product } from '../../../types/ProuductTypes';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { AddProductToWishlist } from '../../../State/customer/wishlistSlice';

const WishlistProductCard = ({ item }: { item: Product }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { updatingProductId } = useAppSelector((store) => store.wishlist);

  const isUpdating = updatingProductId === item.id;
  const productImage = item.images?.[0];
  const sellerName = item.seller?.businessDetails?.businessName;

  const handleRemoveWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (item.id && !isUpdating) {
      dispatch(AddProductToWishlist({ productId: item.id }));
    }
  };

  const handleNavigate = () => {
    if (item.id) {
      navigate(
        `/product-details/${item.category?.categoryId || 'product'}/${encodeURIComponent(
          item.title || 'item'
        )}/${item.id}`
      );
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleNavigate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNavigate();
        }
      }}
      className={`group relative bg-white rounded-2xl border border-gray-200 hover:border-teal-500/50 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col cursor-pointer ${
        isUpdating ? 'opacity-60 pointer-events-none' : ''
      }`}
    >
      {/* Remove from Wishlist Button */}
      <div className="absolute top-2.5 right-2.5 z-10">
        <Tooltip title="Remove from wishlist">
          <IconButton
            size="small"
            onClick={handleRemoveWishlist}
            disabled={isUpdating}
            aria-label="Remove from wishlist"
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(4px)',
              boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
              color: teal[700],
              '&:hover': {
                backgroundColor: '#fef2f2',
                color: '#dc2626',
              },
            }}
          >
            {isUpdating ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <Close sx={{ fontSize: 18 }} />
            )}
          </IconButton>
        </Tooltip>
      </div>

      {/* Discount Badge */}
      {item.discountPercent > 0 && (
        <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-teal-600 text-white shadow-xs">
          {item.discountPercent}% OFF
        </span>
      )}

      {/* Product Image */}
      <div className="w-full aspect-[3/4] bg-gray-50 overflow-hidden flex items-center justify-center">
        {productImage ? (
          <img
            src={productImage}
            alt={item.title || 'Product'}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400 gap-1">
            <Inventory2Outlined sx={{ fontSize: 28 }} />
            <span className="text-xs">No Image</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1">
          {sellerName && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 truncate">
              {sellerName}
            </p>
          )}
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-teal-700 transition-colors">
            {item.title}
          </h3>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline flex-wrap gap-1.5 pt-1">
          <span className="text-sm sm:text-base font-bold text-gray-900">
            ₹{item.sellingPrice?.toLocaleString('en-IN')}
          </span>
          {item.mrpPrice != null && item.mrpPrice > (item.sellingPrice || 0) && (
            <span className="text-xs text-gray-400 line-through">
              ₹{item.mrpPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistProductCard;