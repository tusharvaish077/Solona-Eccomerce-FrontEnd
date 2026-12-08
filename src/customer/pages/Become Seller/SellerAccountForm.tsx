import React, { useState } from "react";
import {
  Alert,
  Button,
  Step,
  StepLabel,
  Stepper,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

import BecomeSellerFormStep1 from "./BecomeSellerFormStep1";
import BecomeSellerFormStep2 from "./BecomeSellerFormStep2";
import BecomeSellerFormStep3 from "./BecomeSellerFormStep3";
import BecomeSellerFormStep4 from "./BecomeSellerFormStep4";
import SellerAuthSkeleton from "./SellerAuthSkeleton";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import {
  clearSellerAuthError,
  createSeller,
  resetSellerAuthState,
} from "../../../State/seller/sellerAuthSlice";

const steps = [
  "Contact & Tax",
  "Pickup Address",
  "Bank Details",
  "Store & Login",
];

interface Props {
  onSwitchToLogin?: () => void;
}

const SellerAccountForm: React.FC<Props> = ({ onSwitchToLogin }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [stepError, setStepError] = useState<string | null>(null);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { loading, error, sellerCreated, createdEmail } = useAppSelector(
    (store) => store.sellerAuth
  );

  const formik = useFormik({
    initialValues: {
      mobile: "",
      gstin: "",
      pickupAddress: {
        name: "",
        mobile: "",
        pincode: "",
        address: "",
        locality: "",
        city: "",
        state: "",
      },
      bankDetails: {
        accountNumber: "",
        ifscCode: "",
        accountHolderName: "",
      },
      sellerName: "",
      email: "",
      businessDetails: {
        businessName: "",
        businessEmail: "",
        businessMobile: "",
        logo: "",
        banner: "",
        businessAddress: "",
      },
      password: "",
    },
    onSubmit: (values) => {
      dispatch(createSeller(values));
    },
  });

  const validateCurrentStep = (): string | null => {
    const v = formik.values;
    if (activeStep === 0) {
      if (!v.mobile.trim()) return "Mobile number is required.";
      if (!v.gstin.trim()) return "GSTIN is required.";
    }
    if (activeStep === 1) {
      const a = v.pickupAddress;
      if (!a.name.trim() || !a.mobile.trim() || !a.pincode.trim()) {
        return "Name, mobile, and pincode are required for pickup address.";
      }
      if (!a.address.trim() || !a.city.trim() || !a.state.trim()) {
        return "Address, city, and state are required.";
      }
    }
    if (activeStep === 2) {
      const b = v.bankDetails;
      if (
        !b.accountNumber.trim() ||
        !b.ifscCode.trim() ||
        !b.accountHolderName.trim()
      ) {
        return "All bank details are required.";
      }
    }
    if (activeStep === 3) {
      if (!v.businessDetails.businessName.trim()) {
        return "Business name is required.";
      }
      if (!v.sellerName.trim()) return "Seller name is required.";
      if (!v.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
        return "A valid email address is required.";
      }
      if (!v.password.trim() || v.password.length < 6) {
        return "Password must be at least 6 characters.";
      }
    }
    return null;
  };

  const handleNext = () => {
    const validationError = validateCurrentStep();
    if (validationError) {
      setStepError(validationError);
      return;
    }
    setStepError(null);

    if (activeStep < steps.length - 1) {
      setActiveStep((prev) => prev + 1);
    } else {
      formik.handleSubmit();
    }
  };

  const handleBack = () => {
    setStepError(null);
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
    }
  };

  if (loading) {
    return <SellerAuthSkeleton fields={4} />;
  }

  if (sellerCreated) {
    return (
      <div className="text-center space-y-4 py-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
          <MarkEmailReadOutlinedIcon sx={{ fontSize: 30 }} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">
          Verification Email Sent
        </h2>
        <p className="text-sm text-gray-600">
          We sent a verification link and OTP to{" "}
          <span className="font-semibold text-gray-900">
            {createdEmail || formik.values.email}
          </span>
          . Verify your email before signing in.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate("/verify-seller")}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              bgcolor: teal[600],
              "&:hover": { bgcolor: teal[700] },
            }}
          >
            Enter OTP Manually
          </Button>
          {onSwitchToLogin && (
            <Button
              fullWidth
              variant="outlined"
              onClick={() => {
                dispatch(resetSellerAuthState());
                onSwitchToLogin();
              }}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                borderRadius: "10px",
                color: teal[700],
                borderColor: teal[600],
              }}
            >
              Go to Login
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Stepper
        activeStep={activeStep}
        alternativeLabel
        sx={{
          "& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed": {
            color: teal[600],
          },
        }}
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {(stepError || error) && (
        <Alert
          severity="error"
          onClose={() => {
            setStepError(null);
            dispatch(clearSellerAuthError());
          }}
          sx={{ borderRadius: "12px" }}
        >
          {stepError || error}
        </Alert>
      )}

      <div>
        {activeStep === 0 && <BecomeSellerFormStep1 formik={formik} />}
        {activeStep === 1 && <BecomeSellerFormStep2 formik={formik} />}
        {activeStep === 2 && <BecomeSellerFormStep3 formik={formik} />}
        {activeStep === 3 && <BecomeSellerFormStep4 formik={formik} />}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <Button
          type="button"
          onClick={handleBack}
          variant="outlined"
          disabled={activeStep === 0 || loading}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            px: 3,
            color: teal[700],
            borderColor: teal[600],
          }}
        >
          Back
        </Button>

        <Button
          type="button"
          onClick={handleNext}
          variant="contained"
          disabled={loading}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            px: 3,
            bgcolor: teal[600],
            "&:hover": { bgcolor: teal[700] },
          }}
        >
          {activeStep === steps.length - 1 ? "Create Account" : "Next"}
        </Button>
      </div>
    </div>
  );
};

export default SellerAccountForm;