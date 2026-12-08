import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { api } from "../../config/Api";
import { Seller } from "../../types/SellerTypes";

interface SellerAuthState {
  otpSent: boolean;
  error: string | null;
  loading: boolean;
  sendingOtp: boolean;
  jwt: string | null;
  sellerCreated: boolean;
  createdEmail: string | null;
}

const initialState: SellerAuthState = {
  otpSent: false,
  error: null,
  loading: false,
  sendingOtp: false,
  jwt: localStorage.getItem("jwt"),
  sellerCreated: false,
  createdEmail: null,
};

const extractErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError(error) && error.response?.data) {
    const data = error.response.data as any;
    if (typeof data === "string") return data;
    return data.message || data.error || fallback;
  }
  return error instanceof Error ? error.message : fallback;
};

export const sendSellerLoginOtp = createAsyncThunk<
  { email: string },
  { email: string },
  { rejectValue: string }
>("sellerAuth/sendLoginOtp", async ({ email }, { rejectWithValue }) => {
  try {
    const cleanEmail = email.trim();
    await api.post("/api/auth/sent/login-signup-otp", {
      email: `signing_${cleanEmail}`,
      role: "ROLE_SELLER",
    });
    return { email: cleanEmail };
  } catch (error) {
    return rejectWithValue(
      extractErrorMessage(error, "Failed to send login OTP")
    );
  }
});

export const sellerLogin = createAsyncThunk<
  { jwt: string; message?: string; role?: string },
  { email: string; otp: string },
  { rejectValue: string }
>("sellerAuth/login", async ({ email, otp }, { rejectWithValue }) => {
  try {
    const response = await api.post("/api/sellers/login", {
      email: email.trim(),
      otp: otp.trim(),
    });
    const jwt = response.data?.jwt;
    if (jwt) {
      localStorage.setItem("jwt", jwt);
    }
    return response.data;
  } catch (error) {
    return rejectWithValue(
      extractErrorMessage(error, "Invalid OTP or login failed")
    );
  }
});

export const createSeller = createAsyncThunk<
  Seller,
  any,
  { rejectValue: string }
>("sellerAuth/createSeller", async (seller, { rejectWithValue }) => {
  try {
    const response = await api.post<Seller>("/api/sellers", seller);
    return response.data;
  } catch (error) {
    return rejectWithValue(
      extractErrorMessage(error, "Failed to create seller account")
    );
  }
});

const sellerAuthSlice = createSlice({
  name: "sellerAuth",
  initialState,
  reducers: {
    resetSellerAuthState: (state) => {
      state.otpSent = false;
      state.error = null;
      state.loading = false;
      state.sendingOtp = false;
      state.sellerCreated = false;
      state.createdEmail = null;
    },
    clearSellerAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Send Seller Login OTP
      .addCase(sendSellerLoginOtp.pending, (state) => {
        state.sendingOtp = true;
        state.error = null;
      })
      .addCase(sendSellerLoginOtp.fulfilled, (state) => {
        state.sendingOtp = false;
        state.otpSent = true;
        state.error = null;
      })
      .addCase(sendSellerLoginOtp.rejected, (state, action) => {
        state.sendingOtp = false;
        state.otpSent = false;
        state.error = action.payload || "Failed to send OTP";
      })

      // Seller Login
      .addCase(sellerLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sellerLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.jwt = action.payload?.jwt || null;
        state.error = null;
      })
      .addCase(sellerLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })

      // Create Seller
      .addCase(createSeller.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.sellerCreated = false;
      })
      .addCase(
        createSeller.fulfilled,
        (state, action: PayloadAction<Seller>) => {
          state.loading = false;
          state.sellerCreated = true;
          state.createdEmail = action.payload?.email || null;
          state.error = null;
        }
      )
      .addCase(createSeller.rejected, (state, action) => {
        state.loading = false;
        state.sellerCreated = false;
        state.error = action.payload || "Failed to create seller account";
      });
  },
});

export const { resetSellerAuthState, clearSellerAuthError } =
  sellerAuthSlice.actions;
export default sellerAuthSlice.reducer;