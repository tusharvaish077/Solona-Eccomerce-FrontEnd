import React, { useEffect, useState } from 'react';
import { Alert, Button, CircularProgress } from '@mui/material';
import { Add, LocationOnOutlined } from '@mui/icons-material';
import { teal } from '@mui/material/colors';
import UserAddressCard from './UserAddressCard';
import AddressFormModal from './AddressFormModal';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import {
  AddressItem,
  AddressRequest,
  addUserAddress,
  clearAddressError,
  deleteUserAddress,
  fetchUserAddresses,
  updateUserAddress,
} from '../../../State/customer/customers/userAddressSlice';

const Address = () => {
  const dispatch = useAppDispatch();
  const { addresses, loading, submitting, error } = useAppSelector(
    (store) => store.userAddress
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<AddressItem | null>(null);

  useEffect(() => {
    dispatch(fetchUserAddresses());
  }, [dispatch]);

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

  const handleSubmit = async (values: AddressRequest) => {
    try {
      if (editingAddress) {
        await dispatch(
          updateUserAddress({ addressId: editingAddress.id, request: values })
        ).unwrap();
      } else {
        await dispatch(addUserAddress(values)).unwrap();
      }
      handleCloseModal();
    } catch (err) {
      console.error('Address save failed:', err);
    }
  };

  const handleDelete = (id: number) => {
    dispatch(deleteUserAddress(id));
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Saved Addresses</h2>
          <p className="text-sm text-gray-500">
            Manage your delivery locations for faster checkout
          </p>
        </div>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenAdd}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '0.65rem',
            px: 2.5,
            py: 1,
            backgroundColor: teal[600],
            '&:hover': { backgroundColor: teal[700] },
            boxShadow: 'none',
          }}
        >
          Add New Address
        </Button>
      </div>

      {error && (
        <Alert severity="error" onClose={() => dispatch(clearAddressError())}>
          {error}
        </Alert>
      )}

      {/* Loading / Empty / Grid */}
      {loading ? (
        <div className="flex justify-center py-14">
          <CircularProgress sx={{ color: teal[600] }} />
        </div>
      ) : addresses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-14 px-4 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
          <LocationOnOutlined sx={{ fontSize: 44, color: '#9ca3af' }} />
          <h3 className="mt-3 text-base font-semibold text-gray-800">
            No saved addresses yet
          </h3>
          <p className="mt-1 text-sm text-gray-500 max-w-sm">
            Add a delivery address now so you can breeze through checkout later.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((item) => (
            <UserAddressCard
              key={item.id}
              address={item}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <AddressFormModal
        open={modalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingAddress}
        submitting={submitting}
      />
    </div>
  );
};

export default Address;