import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Wishlist, WishlistState } from "../../types/wishTypes";
import { api } from "../../config/Api";

interface ExtendedWishlistState extends WishlistState {
  updatingProductId: number | null;
}

const initialState: ExtendedWishlistState = {
  wishlist: null,
  loading: false,
  updatingProductId: null,
  error: null,
};

const API_URL = "/api/wishlist";

const getAuthHeaders = () => {
  const jwt = localStorage.getItem("jwt");
  if (!jwt) {
    return null;
  }
  return {
    Authorization: `Bearer ${jwt}`,
  };
};

export const getWishlistByUserId = createAsyncThunk<
  Wishlist,
  void,
  { rejectValue: string }
>("wishlist/getWishlistByUserId", async (_, { rejectWithValue }) => {
  const headers = getAuthHeaders();
  if (!headers) {
    return rejectWithValue("Authentication required to fetch wishlist");
  }

  try {
    const response = await api.get<Wishlist>(API_URL, { headers });
    console.log("Wishlist fetched successfully:", response.data);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Failed to fetch wishlist"
    );
  }
});

export const AddProductToWishlist = createAsyncThunk<
  Wishlist,
  { productId: number },
  { rejectValue: string }
>(
  "wishlist/addProductToWishlist",
  async ({ productId }, { rejectWithValue }) => {
    const headers = getAuthHeaders();
    if (!headers) {
      return rejectWithValue("Please log in to update your wishlist");
    }

    try {
      const response = await api.post<Wishlist>(
        `${API_URL}/add-product/${productId}`,
        {},
        { headers }
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update wishlist"
      );
    }
  }
);

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    resetWishlistState: (state) => {
      state.wishlist = null;
      state.loading = false;
      state.updatingProductId = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch wishlist (triggers skeleton loader)
      .addCase(getWishlistByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getWishlistByUserId.fulfilled,
        (state, action: PayloadAction<Wishlist>) => {
          state.wishlist = action.payload;
          state.loading = false;
        }
      )
      .addCase(getWishlistByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch wishlist";
      })

      // Toggle/Add product to wishlist (per-item loading, no full-page flash)
      .addCase(AddProductToWishlist.pending, (state, action) => {
        state.updatingProductId = action.meta.arg.productId;
        state.error = null;
      })
      .addCase(
        AddProductToWishlist.fulfilled,
        (state, action: PayloadAction<Wishlist>) => {
          state.wishlist = action.payload;
          state.updatingProductId = null;
        }
      )
      .addCase(AddProductToWishlist.rejected, (state, action) => {
        state.updatingProductId = null;
        state.error = action.payload || "Failed to update wishlist";
      });
  },
});

export const { resetWishlistState } = wishlistSlice.actions;
export default wishlistSlice.reducer;