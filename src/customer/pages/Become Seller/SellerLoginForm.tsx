import React from "react";
import { Alert, Button, CircularProgress, TextField } from "@mui/material";
import { teal } from "@mui/material/colors";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../../State/Store";
import {
  clearSellerAuthError,
  sellerLogin,
  sendSellerLoginOtp,
} from "../../../State/seller/sellerAuthSlice";
import { fetchSellerProfile } from "../../../State/seller/sellerSlice";
import SellerAuthSkeleton from "./SellerAuthSkeleton";

const SellerLoginForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { otpSent, loading, sendingOtp, error } = useAppSelector(
    (store) => store.sellerAuth
  );

  const formik = useFormik({
    initialValues: {
      email: "",
      otp: "",
    },
    validate: (values) => {
      const errors: Record<string, string> = {};
      if (!values.email.trim()) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        errors.email = "Enter a valid email address";
      }
      if (otpSent && !values.otp.trim()) {
        errors.otp = "OTP is required";
      }
      return errors;
    },
    onSubmit: async (values) => {
      try {
        const result = await dispatch(
          sellerLogin({ email: values.email, otp: values.otp })
        ).unwrap();

        if (result?.jwt) {
          dispatch(fetchSellerProfile(result.jwt));
        }
        navigate("/seller");
      } catch {
        // Error is stored in Redux state and displayed in Alert
      }
    },
  });

  const handleSendOtp = async () => {
    formik.setFieldTouched("email", true);
    if (
      !formik.values.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formik.values.email.trim())
    ) {
      return;
    }
    dispatch(clearSellerAuthError());
    dispatch(sendSellerLoginOtp({ email: formik.values.email }));
  };

  if (loading) {
    return <SellerAuthSkeleton fields={2} />;
  }

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-5">
      {error && (
        <Alert
          severity="error"
          onClose={() => dispatch(clearSellerAuthError())}
          sx={{ borderRadius: "12px" }}
        >
          {error}
        </Alert>
      )}

      {otpSent && !error && (
        <Alert severity="success" sx={{ borderRadius: "12px" }}>
          OTP sent to <strong>{formik.values.email}</strong>. Check your inbox.
        </Alert>
      )}

      <TextField
        fullWidth
        name="email"
        label="Seller Email"
        placeholder="you@store.com"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />

      {otpSent && (
        <div className="space-y-2">
          <TextField
            fullWidth
            name="otp"
            label="Verification OTP"
            placeholder="Enter 6-digit OTP"
            value={formik.values.otp}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.otp && Boolean(formik.errors.otp)}
            helperText={formik.touched.otp && formik.errors.otp}
          />
          <div className="flex justify-end">
            <Button
              type="button"
              size="small"
              disabled={sendingOtp}
              onClick={handleSendOtp}
              sx={{ textTransform: "none", fontWeight: 600, color: teal[700] }}
            >
              {sendingOtp ? "Resending..." : "Resend OTP"}
            </Button>
          </div>
        </div>
      )}

      {!otpSent ? (
        <Button
          type="button"
          onClick={handleSendOtp}
          fullWidth
          variant="contained"
          disabled={sendingOtp}
          sx={{
            py: 1.3,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            bgcolor: teal[600],
            "&:hover": { bgcolor: teal[700] },
          }}
        >
          {sendingOtp ? (
            <CircularProgress size={22} color="inherit" />
          ) : (
            "Send Login OTP"
          )}
        </Button>
      ) : (
        <Button
          type="submit"
          fullWidth
          variant="contained"
          disabled={loading}
          sx={{
            py: 1.3,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            bgcolor: teal[600],
            "&:hover": { bgcolor: teal[700] },
          }}
        >
          Login to Seller Dashboard
        </Button>
      )}
    </form>
  );
};

export default SellerLoginForm;