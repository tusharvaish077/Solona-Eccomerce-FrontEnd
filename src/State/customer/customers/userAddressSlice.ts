import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../../config/Api';

export interface AddressItem {
  id: number;
  name: string;
  locality: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  mobile: string;
}

export interface AddressRequest {
  name: string;
  locality: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  mobile: string;
}

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem('jwt')}`,
});

export const fetchUserAddresses = createAsyncThunk<AddressItem[]>(
  'userAddress/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/users/addresses', {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to load addresses'
      );
    }
  }
);

export const addUserAddress = createAsyncThunk<AddressItem, AddressRequest>(
  'userAddress/add',
  async (request, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/users/addresses', request, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to add address'
      );
    }
  }
);

export const updateUserAddress = createAsyncThunk<
  AddressItem,
  { addressId: number; request: AddressRequest }
>(
  'userAddress/update',
  async ({ addressId, request }, { rejectWithValue }) => {
    try {
      const response = await api.put(
        `/api/users/addresses/${addressId}`,
        request,
        { headers: getAuthHeaders() }
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update address'
      );
    }
  }
);

export const deleteUserAddress = createAsyncThunk<number, number>(
  'userAddress/delete',
  async (addressId, { rejectWithValue }) => {
    try {
      await api.delete(`/api/users/addresses/${addressId}`, {
        headers: getAuthHeaders(),
      });
      return addressId;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete address'
      );
    }
  }
);

interface UserAddressState {
  addresses: AddressItem[];
  loading: boolean;
  submitting: boolean;
  error: string | null;
}

const initialState: UserAddressState = {
  addresses: [],
  loading: false,
  submitting: false,
  error: null,
};

const userAddressSlice = createSlice({
  name: 'userAddress',
  initialState,
  reducers: {
    clearAddressError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch all
    builder.addCase(fetchUserAddresses.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUserAddresses.fulfilled, (state, action) => {
      state.loading = false;
      state.addresses = action.payload;
    });
    builder.addCase(fetchUserAddresses.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Add
    builder.addCase(addUserAddress.pending, (state) => {
      state.submitting = true;
      state.error = null;
    });
    builder.addCase(addUserAddress.fulfilled, (state, action) => {
      state.submitting = false;
      state.addresses.push(action.payload);
    });
    builder.addCase(addUserAddress.rejected, (state, action) => {
      state.submitting = false;
      state.error = action.payload as string;
    });

    // Update
    builder.addCase(updateUserAddress.pending, (state) => {
      state.submitting = true;
      state.error = null;
    });
    builder.addCase(updateUserAddress.fulfilled, (state, action) => {
      state.submitting = false;
      const idx = state.addresses.findIndex((a) => a.id === action.payload.id);
      if (idx !== -1) {
        state.addresses[idx] = action.payload;
      }
    });
    builder.addCase(updateUserAddress.rejected, (state, action) => {
      state.submitting = false;
      state.error = action.payload as string;
    });

    // Delete
    builder.addCase(deleteUserAddress.pending, (state) => {
      state.error = null;
    });
    builder.addCase(deleteUserAddress.fulfilled, (state, action) => {
      state.addresses = state.addresses.filter((a) => a.id !== action.payload);
    });
    builder.addCase(deleteUserAddress.rejected, (state, action) => {
      state.error = action.payload as string;
    });
  },
});

export const { clearAddressError } = userAddressSlice.actions;
export default userAddressSlice.reducer;