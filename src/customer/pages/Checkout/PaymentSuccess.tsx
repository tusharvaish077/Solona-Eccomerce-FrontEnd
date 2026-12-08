import React, { useEffect, useRef } from 'react';
import { Button, CircularProgress } from '@mui/material';
import {
  CheckCircleOutline,
  ErrorOutline,
  ShoppingBagOutlined,
  StorefrontOutlined,
} from '@mui/icons-material';
import { teal } from '@mui/material/colors';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { paymentSuccess } from '../../../State/customer/orderSlice';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { orderId } = useParams();
  const hasDispatched = useRef(false);

  const { loading, error } = useAppSelector((store) => store.order);

  useEffect(() => {
    if (hasDispatched.current) return;

    const queryParams = new URLSearchParams(location.search);
    const paymentId = queryParams.get('razorpay_payment_id') || '';
    const paymentLinkId = queryParams.get('razorpay_payment_link_id') || '';
    const jwt = localStorage.getItem('jwt') || '';

    if (paymentId && paymentLinkId && jwt) {
      hasDispatched.current = true;
      dispatch(paymentSuccess({ paymentId, paymentLinkId, jwt }));
    }
  }, [dispatch, location.search, orderId]);

  return (
    <div className="min-h-[85vh] bg-gray-50/70 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200/80 shadow-sm p-8 text-center space-y-6">
        {loading ? (
          <div className="py-8 space-y-4">
            <CircularProgress sx={{ color: teal[600] }} />
            <h2 className="text-lg font-semibold text-gray-900">
              Verifying your payment...
            </h2>
            <p className="text-sm text-gray-500">
              Please wait while we confirm your order. Do not refresh this page.
            </p>
          </div>
        ) : error ? (
          <>
            <div className="mx-auto w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
              <ErrorOutline sx={{ fontSize: 38, color: '#dc2626' }} />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-gray-900">
                Payment Verification Failed
              </h1>
              <p className="text-sm text-gray-500">{error}</p>
            </div>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate('/account/orders')}
              sx={{
                py: 1.3,
                borderRadius: '0.7rem',
                textTransform: 'none',
                fontWeight: 600,
                backgroundColor: teal[600],
                '&:hover': { backgroundColor: teal[700] },
                boxShadow: 'none',
              }}
            >
              Check My Orders
            </Button>
          </>
        ) : (
          <>
            <div className="mx-auto w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center">
              <CheckCircleOutline sx={{ fontSize: 40, color: teal[600] }} />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-gray-900">
                Order Confirmed!
              </h1>
              <p className="text-sm text-gray-500">
                Thank you for shopping with Solona. Your payment was successful
                and your order is now being processed.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Button
                fullWidth
                variant="contained"
                startIcon={<ShoppingBagOutlined fontSize="small" />}
                onClick={() => navigate('/account/orders')}
                sx={{
                  py: 1.2,
                  borderRadius: '0.7rem',
                  textTransform: 'none',
                  fontWeight: 600,
                  backgroundColor: teal[600],
                  '&:hover': { backgroundColor: teal[700] },
                  boxShadow: 'none',
                }}
              >
                View Orders
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<StorefrontOutlined fontSize="small" />}
                onClick={() => navigate('/')}
                sx={{
                  py: 1.2,
                  borderRadius: '0.7rem',
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: teal[600],
                  color: teal[700],
                  '&:hover': {
                    borderColor: teal[700],
                    backgroundColor: '#f0fdfa',
                  },
                }}
              >
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;