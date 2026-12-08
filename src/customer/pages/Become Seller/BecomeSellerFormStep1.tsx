import React from "react";
import { Box, TextField } from "@mui/material";

const BecomeSellerFormStep1 = ({ formik }: any) => {
  return (
    <Box className="space-y-4">
      <p className="text-sm font-semibold text-gray-800">
        Contact & Tax Details
      </p>
      <TextField
        fullWidth
        name="mobile"
        label="Mobile Number"
        placeholder="10-digit mobile number"
        value={formik.values.mobile}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
      <TextField
        fullWidth
        name="gstin"
        label="GSTIN"
        placeholder="e.g. 22AAAAA0000A1Z5"
        value={formik.values.gstin}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
    </Box>
  );
};

export default BecomeSellerFormStep1;