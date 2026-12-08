import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import { Product } from "../../types/ProuductTypes";

const API_URL = "/api/products";

export interface ProductFilterParams {
  category?: string;
  brand?: string;
  color?: string;
  size?: string;
  minPrice?: number;
  maxPrice?: number;
  minDiscount?: number;
  sort?: string;
  stock?: string;
  pageNumber?: number;
}

export const fetchProductById = createAsyncThunk<Product, number>(
  "products/fetchProductById",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/${productId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to load product"
      );
    }
  }
);

export const searchProduct = createAsyncThunk<Product[], string>(
  "products/searchProduct",
  async (query, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/search`, {
        params: { query },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Search failed"
      );
    }
  }
);

export const fetchAllProducts = createAsyncThunk<any, ProductFilterParams>(
  "products/fetchAllProducts",
  async (params, { rejectWithValue }) => {
    try {
      // Remove empty/undefined params so Spring doesn't receive blank strings
      const cleanParams: Record<string, any> = {
        pageNumber: params.pageNumber ?? 0,
      };

      Object.entries(params).forEach(([key, value]) => {
        if (key !== "pageNumber" && value !== undefined && value !== null && value !== "") {
          cleanParams[key] = value;
        }
      });

      const response = await api.get(API_URL, { params: cleanParams });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch products"
      );
    }
  }
);

interface ProductState {
  product: Product | null;
  products: Product[];
  totalPages: number;
  totalElements: number;
  loading: boolean;
  error: string | null;
  searchProduct: Product[];
}

const initialState: ProductState = {
  product: null,
  products: [],
  totalPages: 1,
  totalElements: 0,
  loading: false,
  error: null,
  searchProduct: [],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load product";
      })

      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload?.content || [];
        state.totalPages = action.payload?.totalPages || 1;
        state.totalElements = action.payload?.totalElements || 0;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch products";
      })

      .addCase(searchProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.searchProduct = Array.isArray(action.payload)
          ? action.payload
          : (action.payload as any)?.content || [];
      })
      .addCase(searchProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Search failed";
      });
  },
});

export default productSlice.reducer;