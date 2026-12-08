import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Button } from '@mui/material';
import { teal } from '@mui/material/colors';
import WishlistProductCard from './WishlistProductCard';
import WishlistSkeleton from './WishlistSkeleton';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { getWishlistByUserId } from '../../../State/customer/wishlistSlice';

const Wishlist = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { wishlist } = useAppSelector((store) => store);

  useEffect(() => {
    dispatch(getWishlistByUserId());
  }, [dispatch]);

  // Show skeleton while initial wishlist is loading
  if (wishlist.loading && !wishlist.wishlist) {
    return <WishlistSkeleton />;
  }

  const products = wishlist.wishlist?.product || [];

  // Empty Wishlist State
  if (!wishlist.loading && products.length === 0) {
    return (
      <div className="bg-gray-50/50 min-h-[75vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-5 shadow-xs">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center">
            <FavoriteBorderIcon sx={{ fontSize: 32, color: teal[600] }} />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-gray-900">Your wishlist is empty</h1>
            <p className="text-sm text-gray-500">
              Save items you love so you can easily find them later.
            </p>
          </div>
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
            Explore Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50/50 min-h-screen py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <section>
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              My Wishlist
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {products.length} {products.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {products.map((item) => (
              <WishlistProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Wishlist;