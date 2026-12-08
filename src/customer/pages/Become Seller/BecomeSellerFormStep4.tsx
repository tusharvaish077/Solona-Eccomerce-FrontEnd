import React from "react";
import { Box, TextField } from "@mui/material";

const path = "businessDetails";

const BecomeSellerFormStep4 = ({ formik }: any) => {
  return (
    <Box className="space-y-4">
      <p className="text-sm font-semibold text-gray-800">
        Store & Account Details
      </p>
      <TextField
        fullWidth
        size="small"
        name={`${path}.businessName`}
        label="Business / Store Name"
        value={formik.values.businessDetails.businessName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
      <TextField
        fullWidth
        size="small"
        name="sellerName"
        label="Seller Full Name"
        value={formik.values.sellerName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
      <TextField
        fullWidth
        size="small"
        type="email"
        name="email"
        label="Email Address"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
      <TextField
        fullWidth
        size="small"
        type="password"
        name="password"
        label="Password"
        helperText="Minimum 6 characters"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required
      />
    </Box>
  );
};

export default BecomeSellerFormStep4;