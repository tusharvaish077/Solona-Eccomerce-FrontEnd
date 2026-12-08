import React from "react";
import { Box, TextField } from "@mui/material";

const path = "bankDetails";

const BecomeSellerFormStep3 = ({ formik }: any) => {
  return (
    <Box className="space-y-4">
      <p className="text-sm font-semibold text-gray-800">Bank Details</p>
      <TextField
        fullWidth
        name={`${path}.accountHolderName`}
        label="Account Holder Name"
        value={formik.values.bankDetails.accountHolderName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
      <TextField
        fullWidth
        name={`${path}.accountNumber`}
        label="Account Number"
        value={formik.values.bankDetails.accountNumber}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
      <TextField
        fullWidth
        name={`${path}.ifscCode`}
        label="IFSC Code"
        value={formik.values.bankDetails.ifscCode}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
    </Box>
  );
};

export default BecomeSellerFormStep3;