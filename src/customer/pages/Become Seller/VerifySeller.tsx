import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Button,
  CircularProgress,
  Paper,
  TextField,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";

import { api } from "../../../config/Api";

type VerifyStatus = "idle" | "verifying" | "success" | "error";

const VerifySeller: React.FC = () => {
  const { otp: urlOtp } = useParams<{ otp?: string }>();
  const navigate = useNavigate();

  const [otpInput, setOtpInput] = useState(urlOtp || "");
  const [status, setStatus] = useState<VerifyStatus>(
    urlOtp ? "verifying" : "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [verifiedEmail, setVerifiedEmail] = useState<string>("");

  // Prevents React 18 StrictMode double-invoke from failing after the OTP is consumed
  const hasAttemptedAutoVerify = useRef(false);

  const verifyOtp = async (code: string) => {
    const trimmed = code.trim();
    if (!trimmed) {
      setStatus("error");
      setErrorMessage("Please enter your verification OTP.");
      return;
    }

    setStatus("verifying");
    setErrorMessage("");

    try {
      const response = await api.patch(
        `/api/sellers/verify/${encodeURIComponent(trimmed)}`
      );
      setVerifiedEmail(response.data?.email || "");
      setStatus("success");
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (typeof err.response?.data === "string" ? err.response.data : null) ||
        "Invalid or expired verification OTP. Please check your email and try again.";
      setErrorMessage(msg);
      setStatus("error");
    }
  };

  useEffect(() => {
    if (urlOtp && !hasAttemptedAutoVerify.current) {
      hasAttemptedAutoVerify.current = true;
      verifyOtp(urlOtp);
    }
  }, [urlOtp]);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyOtp(otpInput);
  };

  return (
    <div className="min-h-[85vh] bg-gray-50/60 flex items-center justify-center px-4 py-12">
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 460,
          borderRadius: "20px",
          border: "1px solid #e5e7eb",
          p: { xs: 3.5, sm: 5 },
          textAlign: "center",
        }}
      >
        {status === "verifying" && (
          <div className="space-y-4 py-6">
            <CircularProgress size={44} sx={{ color: teal[600] }} />
            <h1 className="text-xl font-bold text-gray-900">
              Verifying your seller account...
            </h1>
            <p className="text-sm text-gray-500">
              Please wait while we confirm your verification code.
            </p>
          </div>
        )}

        {status === "success" && (
          <div className="space-y-4 py-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
              <CheckCircleOutlineIcon sx={{ fontSize: 38 }} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">
              Email Verified!
            </h1>
            <p className="text-sm text-gray-600">
              {verifiedEmail ? (
                <>
                  Your seller account for{" "}
                  <span className="font-semibold text-gray-900">
                    {verifiedEmail}
                  </span>{" "}
                  is now verified. You can sign in to access your seller
                  dashboard.
                </>
              ) : (
                "Your seller account has been verified. You can now sign in to access your seller dashboard."
              )}
            </p>
            <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="contained"
                onClick={() => navigate("/become-seller")}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "10px",
                  px: 3,
                  bgcolor: teal[600],
                  "&:hover": { bgcolor: teal[700] },
                }}
              >
                Go to Seller Login
              </Button>
              <Button
                variant="outlined"
                onClick={() => navigate("/")}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "10px",
                  color: teal[700],
                  borderColor: teal[600],
                }}
              >
                Back to Store
              </Button>
            </div>
          </div>
        )}

        {(status === "idle" || status === "error") && (
          <div className="space-y-5">
            <div
              className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center ${
                status === "error"
                  ? "bg-red-50 text-red-600"
                  : "bg-teal-50 text-teal-600"
              }`}
            >
              {status === "error" ? (
                <ErrorOutlineIcon sx={{ fontSize: 32 }} />
              ) : (
                <MarkEmailReadOutlinedIcon sx={{ fontSize: 30 }} />
              )}
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-gray-900">
                Verify Seller Account
              </h1>
              <p className="text-sm text-gray-500">
                Enter the verification OTP sent to your email address.
              </p>
            </div>

            {status === "error" && errorMessage && (
              <Alert severity="error" sx={{ textAlign: "left", borderRadius: "12px" }}>
                {errorMessage}
              </Alert>
            )}

            <form onSubmit={handleManualSubmit} className="space-y-4">
              <TextField
                fullWidth
                label="Verification OTP"
                placeholder="Enter 6-digit OTP"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                required
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "10px",
                  py: 1.25,
                  bgcolor: teal[600],
                  "&:hover": { bgcolor: teal[700] },
                }}
              >
                Verify Account
              </Button>
            </form>
          </div>
        )}
      </Paper>
    </div>
  );
};

export default VerifySeller;