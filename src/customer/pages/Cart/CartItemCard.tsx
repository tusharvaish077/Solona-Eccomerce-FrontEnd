import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Add as AddIcon,
  Close,
  Inventory2Outlined,
  Remove,
  ReplayOutlined,
} from '@mui/icons-material';
import { Button, CircularProgress, Divider, IconButton, Tooltip } from '@mui/material';
import { teal } from '@mui/material/colors';
import { CartItem } from '../../../types/cartType';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { deleteCartItem, updateCartItem } from '../../../State/customer/cartSlice';

const CartItemCard = ({ item }: { item: CartItem }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { updatingItemId } = useAppSelector((store) => store.cart);

  const isUpdating = updatingItemId === item.id;
  const sellerName = item.product?.seller?.businessDetails?.businessName;
  const productImage = item.product?.images?.[0];

  const handleUpdateQuantity = (delta: number) => () => {
    const jwt = localStorage.getItem('jwt');
    if (!jwt) return;
    dispatch(
      updateCartItem({
        jwt,
        cartItemId: item.id,
        cartItem: { quantity: item.quantity + delta },
      })
    );
  };

  const handleRemoveItem = () => {
    const jwt = localStorage.getItem('jwt');
    if (!jwt) return;
    dispatch(deleteCartItem({ jwt, cartItemId: item.id }));
  };

  const handleNavigateToProduct = () => {
    if (item.product?.id) {
      navigate(
        `/product-details/${item.product.category?.categoryId || 'product'}/${encodeURIComponent(
          item.product.title || 'item'
        )}/${item.product.id}`
      );
    }
  };

  const discountPercent =
    item.mrpPrice && item.sellingPrice && item.mrpPrice > item.sellingPrice
      ? Math.round(((item.mrpPrice - item.sellingPrice) / item.mrpPrice) * 100)
      : 0;

  return (
    <div
      className={`relative bg-white rounded-2xl border border-gray-200 hover:border-teal-500/40 transition-all duration-200 overflow-hidden ${
        isUpdating ? 'opacity-70 pointer-events-none' : ''
      }`}
    >
      {/* Remove Item Button */}
      <div className="absolute top-3 right-3 z-10">
        <Tooltip title="Remove from bag">
          <IconButton
            size="small"
            onClick={handleRemoveItem}
            disabled={isUpdating}
            aria-label="Remove item"
            sx={{
              color: 'text.secondary',
              '&:hover': {
                color: '#dc2626',
                backgroundColor: '#fef2f2',
              },
            }}
          >
            {isUpdating ? <CircularProgress size={16} color="inherit" /> : <Close fontSize="small" />}
          </IconButton>
        </Tooltip>
      </div>

      {/* Product Info */}
      <div className="p-5 flex gap-4 sm:gap-5 pr-12">
        <div
          onClick={handleNavigateToProduct}
          className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-xl overflow-hidden border border-gray-100 bg-gray-50 cursor-pointer flex items-center justify-center"
        >
          {productImage ? (
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              src={productImage}
              alt={item.product?.title || 'Product'}
            />
          ) : (
            <Inventory2Outlined className="text-gray-400" />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          {sellerName && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 truncate">
              {sellerName}
            </p>
          )}

          <h2
            onClick={handleNavigateToProduct}
            className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 cursor-pointer hover:text-teal-700 transition-colors"
          >
            {item.product?.title}
          </h2>

          {/* Attribute Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {item.size && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                Size: {item.size}
              </span>
            )}
            {item.product?.color && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                {item.product.color}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-500 pt-1">
            <ReplayOutlined sx={{ fontSize: 15, color: teal[600] }} />
            <span>7 days replacement available</span>
          </div>
        </div>
      </div>

      <Divider />

      {/* Bottom Controls: Quantity & Price */}
      <div className="px-5 py-3 bg-gray-50/60 flex items-center justify-between gap-4">
        <div className="inline-flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white">
          <Button
            size="small"
            disabled={item.quantity <= 1 || isUpdating}
            onClick={handleUpdateQuantity(-1)}
            sx={{ minWidth: '36px', height: '34px', borderRadius: 0, color: teal[700] }}
          >
            <Remove fontSize="small" />
          </Button>

          <span className="w-10 text-center text-sm font-semibold text-gray-900 select-none">
            {item.quantity}
          </span>

          <Button
            size="small"
            disabled={isUpdating}
            onClick={handleUpdateQuantity(1)}
            sx={{ minWidth: '36px', height: '34px', borderRadius: 0, color: teal[700] }}
          >
            <AddIcon fontSize="small" />
          </Button>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-base sm:text-lg font-bold text-gray-900">
            ₹{item.sellingPrice?.toLocaleString('en-IN')}
          </span>
          {item.mrpPrice != null && item.mrpPrice > (item.sellingPrice || 0) && (
            <span className="text-xs sm:text-sm text-gray-400 line-through">
              ₹{item.mrpPrice.toLocaleString('en-IN')}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;