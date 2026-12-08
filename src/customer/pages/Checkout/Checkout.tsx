import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  CircularProgress,
  Radio,
  RadioGroup,
} from '@mui/material';
import {
  Add,
  LocationOnOutlined,
  LockOutlined,
  PaymentOutlined,
} from '@mui/icons-material';
import { teal } from '@mui/material/colors';
import AddressCard from './AddressCard';
import PricingCard from '../Cart/PricingCard';
import AddressFormModal from '../Account/AddressFormModal';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import {
  AddressItem,
  AddressRequest,
  addUserAddress,
  clearAddressError,
  fetchUserAddresses,
  updateUserAddress,
} from '../../../State/customer/customers/userAddressSlice';
// 1. Add these imports at the top of Checkout.tsx
import { createOrder } from '../../../State/customer/orderSlice';

import razorpayLogo from '../../../Assets/razorpay-logo.png';
import stripeLogo from '../../../Assets/stripe.png';

const paymentGatewayList = [
  {
    value: 'RAZORPAY',
    image: razorpayLogo,
    label: 'Razorpay',
  },
  {
    value: 'STRIPE',
    image: stripeLogo,
    label: 'Stripe',
  },
];

const Checkout = () => {
  const dispatch = useAppDispatch();
  const { addresses, loading, submitting, error } = useAppSelector(
    (store) => store.userAddress
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [paymentGateway, setPaymentGateway] = useState('RAZORPAY');
  const [editingAddress, setEditingAddress] = useState<AddressItem | null>(null);
  useEffect(() => {
    dispatch(fetchUserAddresses());
  }, [dispatch]);

  // Auto-select the first saved address once loaded
  useEffect(() => {
    if (addresses.length > 0 && selectedAddressId === null) {
      setSelectedAddressId(addresses[0].id);
    }
  }, [addresses, selectedAddressId]);

  const selectedAddress: AddressItem | undefined = addresses.find(
    (addr) => addr.id === selectedAddressId
  );

  const handleAddAddress = async (values: AddressRequest) => {
    try {
      const created = await dispatch(addUserAddress(values)).unwrap();
      setSelectedAddressId(created.id);
      setModalOpen(false);
    } catch (err) {
      console.error('Failed to save address:', err);
    }
  };
  const handleOpenAdd = () => {
    setEditingAddress(null);
    setModalOpen(true);
    };

    const handleOpenEdit = (address: AddressItem) => {
    setEditingAddress(address);
    setModalOpen(true);
    };

    const handleCloseModal = () => {
    setModalOpen(false);
    setEditingAddress(null);
    };
    const handleSaveAddress = async (values: AddressRequest) => {
  try {
    if (editingAddress) {
      await dispatch(
        updateUserAddress({ addressId: editingAddress.id, request: values })
      ).unwrap();
    } else {
      const created = await dispatch(addUserAddress(values)).unwrap();
      setSelectedAddressId(created.id);
    }
    handleCloseModal();
  } catch (err) {
    console.error('Failed to save address:', err);
  }
};
// 2. Read order state alongside userAddress (check your Store.ts key — usually `order`)

const { loading: orderLoading, error: orderError } = useAppSelector(
  (store) => store.order
);

// 3. Replace handleCheckout with this:
const handleCheckout = async () => {
  if (!selectedAddress) return;

  const jwt = localStorage.getItem('jwt');
  if (!jwt) return;

  try {
    await dispatch(
      createOrder({
        address: selectedAddress,
        jwt,
        paymentGateway,
      })
    ).unwrap();
    // createOrder automatically redirects via window.location.href = response.data.payment_link_url
  } catch (err) {
    console.error('Checkout failed:', err);
  }
};

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 px-4 sm:px-8 lg:px-20 xl:px-40">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
          <p className="text-sm text-gray-500">
            Select a delivery address and payment method to complete your order
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ================= LEFT: ADDRESS SELECTION ================= */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-teal-50 text-teal-600">
                  <LocationOnOutlined fontSize="small" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">
                    Delivery Address
                  </h2>
                  <p className="text-xs text-gray-500">
                    {addresses.length} saved{' '}
                    {addresses.length === 1 ? 'address' : 'addresses'}
                  </p>
                </div>
              </div>

              <Button
                variant="outlined"
                size="small"
                startIcon={<Add />}
                onClick={() => setModalOpen(true)}
                sx={{
                  textTransform: 'none',
                  fontWeight: 600,
                  borderRadius: '0.6rem',
                  borderColor: teal[600],
                  color: teal[700],
                  '&:hover': {
                    borderColor: teal[700],
                    backgroundColor: '#f0fdfa',
                  },
                }}
              >
                Add New Address
              </Button>
            </div>

            {error && (
              <Alert
                severity="error"
                onClose={() => dispatch(clearAddressError())}
              >
                {error}
              </Alert>
            )}

            {loading ? (
              <div className="flex justify-center py-12">
                <CircularProgress sx={{ color: teal[600] }} />
              </div>
            ) : addresses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
                <LocationOnOutlined sx={{ fontSize: 42, color: '#9ca3af' }} />
                <h3 className="mt-3 text-base font-semibold text-gray-800">
                  No delivery address found
                </h3>
                <p className="mt-1 text-sm text-gray-500 max-w-sm">
                  Add a shipping address to proceed with your order.
                </p>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setModalOpen(true)}
                  sx={{
                    mt: 2.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: '0.6rem',
                    backgroundColor: teal[600],
                    '&:hover': { backgroundColor: teal[700] },
                    boxShadow: 'none',
                  }}
                >
                  Add Address
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {addresses.map((item) => (
                  <AddressCard
                    key={item.id}
                    address={item}
                    selected={selectedAddressId === item.id}
                    onSelect={() => setSelectedAddressId(item.id)}
                    onEdit={handleOpenEdit}
                    />
                ))}
              </div>
            )}
          </div>

          {/* ================= RIGHT: PAYMENT & SUMMARY ================= */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Payment Gateway Selector */}
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                <PaymentOutlined className="text-teal-600" fontSize="small" />
                <h2 className="text-base font-bold text-gray-900">
                  Payment Method
                </h2>
              </div>

              <RadioGroup
                value={paymentGateway}
                onChange={(e) => setPaymentGateway(e.target.value)}
                className="grid grid-cols-2 gap-3"
              >
                {paymentGatewayList.map((item) => {
                  const isSelected = paymentGateway === item.value;
                  return (
                    <div
                      key={item.value}
                      onClick={() => setPaymentGateway(item.value)}
                      className={`flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50/50 ring-1 ring-teal-600'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <Radio
                        checked={isSelected}
                        value={item.value}
                        size="small"
                        sx={{
                          p: 0.5,
                          color: '#9ca3af',
                          '&.Mui-checked': { color: teal[600] },
                        }}
                      />
                      <img
                        className={`${
                          item.value === 'STRIPE' ? 'h-5' : 'h-6'
                        } object-contain`}
                        src={item.image}
                        alt={item.label}
                      />
                    </div>
                  );
                })}
              </RadioGroup>
            </div>

            {/* Order Summary & Checkout CTA */}
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
            <PricingCard />
            <div className="p-5 pt-2 space-y-2.5">
                {orderError && (
                <Alert severity="error" sx={{ mb: 1 }}>
                    {orderError}
                </Alert>
                )}

                <Button
                fullWidth
                variant="contained"
                disabled={!selectedAddress || orderLoading}
                onClick={handleCheckout}
                startIcon={!orderLoading && <LockOutlined fontSize="small" />}
                sx={{
                    py: '12px',
                    borderRadius: '0.7rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    backgroundColor: teal[600],
                    '&:hover': { backgroundColor: teal[700] },
                    boxShadow: 'none',
                }}
                >
                {orderLoading ? (
                    <CircularProgress size={22} color="inherit" />
                ) : (
                    'Pay & Place Order'
                )}
                </Button>
                <p className="text-[11px] text-center text-gray-400">
                100% secure encrypted checkout
                </p>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reuse AddressFormModal so newly added addresses save to DB & auto-select */}
      <AddressFormModal
        open={modalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSaveAddress}
        initialData={editingAddress}
        submitting={submitting}
        />
    </div>
  );
};

export default Checkout;