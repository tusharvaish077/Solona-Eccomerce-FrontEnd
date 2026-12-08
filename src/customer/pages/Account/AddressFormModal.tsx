import React from 'react';
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { teal } from '@mui/material/colors';
import { useFormik } from 'formik';
import { AddressItem, AddressRequest } from '../../../State/customer/customers/userAddressSlice';

interface AddressFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: AddressRequest) => Promise<void>;
  initialData?: AddressItem | null;
  submitting: boolean;
}

const AddressFormModal: React.FC<AddressFormModalProps> = ({
  open,
  onClose,
  onSubmit,
  initialData,
  submitting,
}) => {
  const formik = useFormik<AddressRequest>({
    enableReinitialize: true,
    initialValues: {
      name: initialData?.name || '',
      locality: initialData?.locality || '',
      address: initialData?.address || '',
      city: initialData?.city || '',
      state: initialData?.state || '',
      pincode: initialData?.pincode || '',
      mobile: initialData?.mobile || '',
    },
    validate: (values) => {
      const errors: Partial<Record<keyof AddressRequest, string>> = {};
      if (!values.name.trim()) errors.name = 'Name is required';
      if (!values.address.trim()) errors.address = 'Address is required';
      if (!values.locality.trim()) errors.locality = 'Locality is required';
      if (!values.city.trim()) errors.city = 'City is required';
      if (!values.state.trim()) errors.state = 'State is required';
      if (!/^[1-9][0-9]{5}$/.test(values.pincode))
        errors.pincode = 'Enter a valid 6-digit pincode';
      if (!/^(\+91)?[6-9][0-9]{9}$/.test(values.mobile))
        errors.mobile = 'Enter a valid 10-digit mobile number';
      return errors;
    },
    onSubmit: async (values) => {
      await onSubmit(values);
    },
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle className="flex items-center justify-between font-bold text-gray-900">
        <span>{initialData ? 'Edit Address' : 'Add New Address'}</span>
        <IconButton size="small" onClick={onClose}>
          <Close fontSize="small" />
        </IconButton>
      </DialogTitle>

      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              fullWidth
              size="small"
              name="name"
              label="Full Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />
            <TextField
              fullWidth
              size="small"
              name="mobile"
              label="Mobile Number"
              value={formik.values.mobile}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.mobile && Boolean(formik.errors.mobile)}
              helperText={formik.touched.mobile && formik.errors.mobile}
            />
          </div>

          <TextField
            fullWidth
            size="small"
            name="address"
            label="Flat, House no., Building, Street"
            value={formik.values.address}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.address && Boolean(formik.errors.address)}
            helperText={formik.touched.address && formik.errors.address}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              fullWidth
              size="small"
              name="locality"
              label="Locality / Area"
              value={formik.values.locality}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.locality && Boolean(formik.errors.locality)}
              helperText={formik.touched.locality && formik.errors.locality}
            />
            <TextField
              fullWidth
              size="small"
              name="pincode"
              label="Pincode"
              inputProps={{ maxLength: 6 }}
              value={formik.values.pincode}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.pincode && Boolean(formik.errors.pincode)}
              helperText={formik.touched.pincode && formik.errors.pincode}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              fullWidth
              size="small"
              name="city"
              label="City"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.city && Boolean(formik.errors.city)}
              helperText={formik.touched.city && formik.errors.city}
            />
            <TextField
              fullWidth
              size="small"
              name="state"
              label="State"
              value={formik.values.state}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.state && Boolean(formik.errors.state)}
              helperText={formik.touched.state && formik.errors.state}
            />
          </div>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} sx={{ textTransform: 'none', color: '#4b5563' }}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={submitting}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: '0.5rem',
              px: 3,
              backgroundColor: teal[600],
              '&:hover': { backgroundColor: teal[700] },
            }}
          >
            {submitting ? (
              <CircularProgress size={20} color="inherit" />
            ) : initialData ? (
              'Update Address'
            ) : (
              'Save Address'
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddressFormModal;