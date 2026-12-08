import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { red, teal } from '@mui/material/colors';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CloseIcon from '@mui/icons-material/Close';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Button, IconButton, TextField } from '@mui/material';
import PricingCard from './PricingCard';
import CartItemCard from './CartItemCard';
import CartSkeleton from './CartSkeleton';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { fetchUserCart } from '../../../State/customer/cartSlice';

const Cart = () => {
  const [couponCode, setCouponCode] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { cart } = useAppSelector((store) => store);

  useEffect(() => {
    const jwt = localStorage.getItem('jwt');
    if (jwt) {
      dispatch(fetchUserCart(jwt));
    }
  }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCouponCode(e.target.value.toUpperCase());
  };

  // Show skeleton while initial cart is loading
  if (cart.loading && !cart.cart) {
    return <CartSkeleton />;
  }

  const cartItems = cart.cart?.cartItems || [];
  const appliedCoupon = cart.cart?.couponCode;

  // Empty Cart State
  if (!cart.loading && cartItems.length === 0) {
    return (
      <div className="bg-gray-50/50 min-h-[75vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-5 shadow-xs">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center">
            <ShoppingBagOutlinedIcon sx={{ fontSize: 32, color: teal[600] }} />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-gray-900">Your bag is empty</h1>
            <p className="text-sm text-gray-500">
              Looks like you haven&apos;t added anything to your bag yet.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate('/')}
              sx={{
                py: '0.75rem',
                borderRadius: '0.75rem',
                textTransform: 'none',
                fontWeight: 600,
                backgroundColor: teal[600],
                '&:hover': { backgroundColor: teal[700] },
              }}
            >
              Continue Shopping
            </Button>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate('/wishlist')}
              sx={{
                py: '0.75rem',
                borderRadius: '0.75rem',
                textTransform: 'none',
                fontWeight: 600,
                color: teal[700],
                borderColor: teal[600],
                '&:hover': { borderColor: teal[800], backgroundColor: teal[50] },
              }}
            >
              View Wishlist
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50/50 min-h-screen py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Shopping Bag
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your bag
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => (
              <CartItemCard key={item.id} item={item} />
            ))}
          </div>

          {/* Right: Sticky Summary & Coupons */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 text-sm">
            {/* Coupons Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2.5 font-semibold text-gray-900">
                <LocalOfferIcon sx={{ color: teal[600], fontSize: '18px' }} />
                <span>Apply Coupons</span>
              </div>

              {!appliedCoupon ? (
                <div className="flex items-center gap-2">
                  <TextField
                    fullWidth
                    value={couponCode}
                    onChange={handleChange}
                    placeholder="Enter coupon code"
                    size="small"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                  />
                  <Button
                    variant="outlined"
                    disabled={!couponCode.trim()}
                    sx={{
                      height: '40px',
                      px: 2.5,
                      borderRadius: '10px',
                      textTransform: 'none',
                      fontWeight: 600,
                      color: teal[700],
                      borderColor: teal[600],
                      '&:hover': {
                        borderColor: teal[800],
                        backgroundColor: teal[50],
                      },
                    }}
                  >
                    Apply
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-teal-50 border border-teal-200">
                  <span className="font-semibold text-teal-800">
                    {appliedCoupon} Applied
                  </span>
                  <IconButton size="small" aria-label="Remove coupon">
                    <CloseIcon fontSize="small" className="text-red-600" />
                  </IconButton>
                </div>
              )}
            </div>

            {/* Pricing & Checkout Card */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <PricingCard />
              <div className="p-5 pt-2">
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => navigate('/checkout')}
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    py: '0.85rem',
                    borderRadius: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    backgroundColor: teal[600],
                    boxShadow: '0 4px 14px 0 rgba(0, 137, 123, 0.25)',
                    '&:hover': {
                      backgroundColor: teal[700],
                      boxShadow: '0 6px 20px rgba(0, 137, 123, 0.35)',
                    },
                  }}
                >
                  Proceed to Checkout
                </Button>
              </div>
            </div>

            {/* Wishlist Shortcut */}
            <button
              type="button"
              onClick={() => navigate('/wishlist')}
              className="w-full flex items-center justify-between bg-white border border-gray-200 hover:border-teal-500/50 rounded-2xl p-5 transition-all cursor-pointer"
            >
              <span className="font-semibold text-gray-700">
                Add More From Wishlist
              </span>
              <FavoriteIcon sx={{ color: red[500], fontSize: 20 }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;