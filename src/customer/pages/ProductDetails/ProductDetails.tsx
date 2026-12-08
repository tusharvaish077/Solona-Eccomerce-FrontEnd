import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StarIcon from '@mui/icons-material/Star';
import AddIcon from '@mui/icons-material/Add';
import { red, teal } from '@mui/material/colors';
import {
  Alert,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  Snackbar,
  Tooltip,
} from '@mui/material';
import {
  AddShoppingCart,
  Favorite,
  FavoriteBorder,
  FlashOn,
  LocalShipping,
  Remove,
  Shield,
  Wallet,
  WorkspacePremium,
} from '@mui/icons-material';
import SimilarProducts from './SimilarProducts';
import ProductDetailsSkeleton from './ProductDetailsSkeleton';
import ReviewCard from '../Review/ReviewCard';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { fetchProductById } from '../../../State/customer/ProductSlice';
import { fetchUserProfile } from '../../../State/AuthSlice';
import { addItemToCart } from '../../../State/customer/cartSlice';
import { AddProductToWishlist } from '../../../State/customer/wishlistSlice';

const PageDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({ open: false, message: '', severity: 'success' });

  const dispatch = useAppDispatch();
  const { productId } = useParams();
  const { product, wishlist } = useAppSelector((store) => store);
  const navigate = useNavigate();

  const currentProduct = product.product;
  const numericProductId = productId ? Number(productId) : null;

  const isWishlisted = Boolean(
    currentProduct?.id &&
      wishlist.wishlist?.product?.some((item) => item.id === currentProduct.id)
  );
  const isUpdatingWishlist = Boolean(
    currentProduct?.id && wishlist.updatingProductId === currentProduct.id
  );

  const rawSizes = currentProduct?.sizes;
  const availableSizes: string[] = Array.isArray(rawSizes)
    ? rawSizes.filter(Boolean)
    : typeof rawSizes === 'string'
      ? rawSizes
          .split(',')
          .map((s: string) => s.trim())
          .filter(Boolean)
      : [];

  const hasSizes = availableSizes.length > 0;

  useEffect(() => {
    if (numericProductId) {
      dispatch(fetchProductById(numericProductId));
      setActiveImage(0);
      setQuantity(1);
    }
  }, [dispatch, numericProductId]);

  useEffect(() => {
    if (availableSizes.length > 0) {
      setSelectedSize(availableSizes[0]);
    } else {
      setSelectedSize('');
    }
  }, [currentProduct?.id]);

  // Show skeleton while fetching or switching to a different product
  const isLoadingProduct =
    product.loading ||
    !currentProduct ||
    (numericProductId !== null && currentProduct.id !== numericProductId);

  if (isLoadingProduct) {
    return <ProductDetailsSkeleton />;
  }

  const handleActiveImage = (value: number) => () => {
    setActiveImage(value);
  };

  const verifySession = async (redirectAfterLogin: string): Promise<string | null> => {
    const jwt = localStorage.getItem('jwt');
    if (!jwt) {
      navigate('/login', { state: { from: redirectAfterLogin } });
      return null;
    }

    try {
      await dispatch(fetchUserProfile({ jwt })).unwrap();
      return jwt;
    } catch {
      localStorage.removeItem('jwt');
      navigate('/login', { state: { from: redirectAfterLogin } });
      return null;
    }
  };

  const handleAddToWishlist = async () => {
    if (isUpdatingWishlist) return;

    const jwt = await verifySession(window.location.pathname);
    if (!jwt || !currentProduct?.id) return;

    const wasWishlisted = isWishlisted;

    try {
      await dispatch(AddProductToWishlist({ productId: currentProduct.id })).unwrap();
      setSnackbar({
        open: true,
        message: wasWishlisted ? 'Removed from Wishlist' : 'Added to Wishlist',
        severity: 'success',
      });
    } catch {
      setSnackbar({
        open: true,
        message: 'Failed to update wishlist. Please try again.',
        severity: 'error',
      });
    }
  };

  const handleAddToCart = async () => {
    const jwt = await verifySession(window.location.pathname);
    if (!jwt || !currentProduct?.id) return;

    try {
      await dispatch(
        addItemToCart({
          jwt,
          request: {
            productId: currentProduct.id,
            size: hasSizes ? selectedSize : '',
            quantity: quantity || 1,
          },
        })
      ).unwrap();

      setSnackbar({
        open: true,
        message: 'Item added to your bag',
        severity: 'success',
      });
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      setSnackbar({
        open: true,
        message: 'Failed to add item to bag. Please try again.',
        severity: 'error',
      });
    }
  };

  const handleCheckout = async () => {
    const jwt = await verifySession('/checkout');
    if (!jwt || !currentProduct?.id) return;

    try {
      await dispatch(
        addItemToCart({
          jwt,
          request: {
            productId: currentProduct.id,
            size: hasSizes ? selectedSize : '',
            quantity: quantity || 1,
          },
        })
      ).unwrap();

      navigate('/checkout');
    } catch (error) {
      console.error('Failed to add item to cart for Buy Now:', error);
      setSnackbar({
        open: true,
        message: 'Could not proceed to checkout. Please try again.',
        severity: 'error',
      });
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Sticky Image Gallery */}
          <section className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4 lg:sticky lg:top-24">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto sm:w-20 shrink-0 pb-1 sm:pb-0">
              {currentProduct?.images?.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={handleActiveImage(index)}
                  className={`relative w-16 h-20 sm:w-20 sm:h-24 shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer bg-gray-50 ${
                    activeImage === index
                      ? 'border-teal-600 ring-2 ring-teal-500/20 shadow-sm'
                      : 'border-gray-200 hover:border-teal-400 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    className="w-full h-full object-cover"
                    src={item}
                    alt={`${currentProduct?.title || 'Product'} view ${index + 1}`}
                  />
                </button>
              ))}
            </div>

            {/* Active Main Image with Floating Wishlist Button */}
            <div className="relative flex-1 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <Tooltip
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                placement="left"
              >
                <IconButton
                  onClick={handleAddToWishlist}
                  disabled={isUpdatingWishlist}
                  aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    zIndex: 10,
                    backgroundColor: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(6px)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    color: isWishlisted ? red[500] : teal[700],
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#ffffff',
                      color: isWishlisted ? red[600] : teal[900],
                      transform: 'scale(1.06)',
                    },
                  }}
                >
                  {isUpdatingWishlist ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : isWishlisted ? (
                    <Favorite />
                  ) : (
                    <FavoriteBorder />
                  )}
                </IconButton>
              </Tooltip>

              <img
                className="w-full h-[420px] sm:h-[540px] lg:h-[600px] object-cover transition-all duration-300"
                src={currentProduct?.images?.[activeImage]}
                alt={currentProduct?.title || 'Product'}
              />
            </div>
          </section>

          {/* Right: Product Info & Actions */}
          <section className="lg:col-span-6 space-y-6">
            {/* Brand & Title */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary-color">
                {currentProduct?.seller?.businessDetails?.businessName}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                {currentProduct?.title}
              </h1>

              {/* Ratings Pill */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-gray-200 bg-gray-50/80 text-sm">
                  <div className="flex items-center gap-1 font-semibold text-gray-900">
                    <span>4</span>
                    <StarIcon sx={{ color: teal[600], fontSize: '17px' }} />
                  </div>
                  <Divider orientation="vertical" flexItem />
                  <span className="text-gray-600 font-medium">234 Ratings</span>
                </div>
              </div>
            </div>

            <Divider />

            {/* Price Block */}
            <div className="space-y-1.5">
              <div className="price flex flex-wrap items-baseline gap-3">
                <span className="font-sans text-3xl font-bold text-gray-900">
                  ₹{currentProduct?.sellingPrice?.toLocaleString('en-IN')}
                </span>
                <span className="text-lg line-through text-gray-400">
                  ₹{currentProduct?.mrpPrice?.toLocaleString('en-IN')}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-semibold bg-teal-50 text-teal-700">
                  {currentProduct?.discountPercent}% OFF
                </span>
              </div>
              <p className="text-xs text-gray-500">
                Inclusive of all taxes. Free shipping above ₹499.
              </p>
            </div>

            {/* Conditional Size Selector */}
            {hasSizes && (
              <div className="space-y-2.5 pt-1">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  Select Size
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'border-teal-600 bg-teal-50 text-teal-700 ring-1 ring-teal-600'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-teal-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-2.5 pt-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                Quantity
              </h2>
              <div className="inline-flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white shadow-xs">
                <Button
                  disabled={quantity === 1}
                  onClick={() => setQuantity(quantity - 1)}
                  sx={{
                    minWidth: '44px',
                    height: '42px',
                    borderRadius: 0,
                    color: teal[700],
                  }}
                >
                  <Remove fontSize="small" />
                </Button>

                <span className="w-12 text-center font-semibold text-gray-900 select-none">
                  {quantity}
                </span>

                <Button
                  onClick={() => setQuantity(quantity + 1)}
                  sx={{
                    minWidth: '44px',
                    height: '42px',
                    borderRadius: 0,
                    color: teal[700],
                  }}
                >
                  <AddIcon fontSize="small" />
                </Button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Button
                fullWidth
                variant="outlined"
                onClick={handleAddToCart}
                startIcon={<AddShoppingCart />}
                sx={{
                  py: '0.95rem',
                  borderRadius: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  color: teal[700],
                  borderColor: teal[600],
                  borderWidth: '1.5px',
                  '&:hover': {
                    borderWidth: '1.5px',
                    borderColor: teal[800],
                    backgroundColor: teal[50],
                  },
                }}
              >
                Add To Bag
              </Button>

              <Button
                fullWidth
                variant="contained"
                onClick={handleCheckout}
                startIcon={<FlashOn />}
                sx={{
                  py: '0.95rem',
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
                Buy Now
              </Button>
            </div>

            {/* Trust & Delivery Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-gray-50/90 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                  <Shield sx={{ color: teal[600], fontSize: '20px' }} />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Authentic & Quality Assured
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                  <WorkspacePremium sx={{ color: teal[600], fontSize: '20px' }} />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  100% money back guarantee
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                  <LocalShipping sx={{ color: teal[600], fontSize: '20px' }} />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Free Shipping & Returns
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                  <Wallet sx={{ color: teal[600], fontSize: '20px' }} />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Pay on delivery might be available
                </p>
              </div>
            </div>

            {/* Product Description */}
            <div className="pt-2 space-y-2.5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                Product Details
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {currentProduct?.description}
              </p>
            </div>

            <Divider />

            {/* Reviews Section */}
            <div className="pt-2 space-y-5">
              <h2 className="text-base font-bold text-gray-900">
                Customer Reviews
              </h2>
              <ReviewCard />
              <Divider />
            </div>
          </section>
        </div>

        {/* Similar Products Section */}
        <div className="mt-20 pt-10 border-t border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Similar Products
            </h2>
          </div>
          <SimilarProducts />
        </div>
      </div>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default PageDetails;