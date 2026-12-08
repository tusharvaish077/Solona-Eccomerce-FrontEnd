import React from "react";
import { Box, TextField } from "@mui/material";
import Grid from "@mui/material/Grid";

const path = "pickupAddress";

const BecomeSellerFormStep2 = ({ formik }: any) => {
  return (
    <Box className="space-y-4">
      <p className="text-sm font-semibold text-gray-800">Pickup Address</p>
      <Grid container spacing={2}>
        <Grid size={12}>
          <TextField
            fullWidth
            size="small"
            name={`${path}.name`}
            label="Contact Name"
            value={formik.values.pickupAddress.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
        </Grid>

        <Grid size={6}>
          <TextField
            fullWidth
            size="small"
            name={`${path}.mobile`}
            label="Mobile"
            value={formik.values.pickupAddress.mobile}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
        </Grid>

        <Grid size={6}>
          <TextField
            fullWidth
            size="small"
            name={`${path}.pincode`}
            label="Pincode"
            value={formik.values.pickupAddress.pincode}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            size="small"
            name={`${path}.address`}
            label="Street Address"
            value={formik.values.pickupAddress.address}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            size="small"
            name={`${path}.locality`}
            label="Locality / Landmark"
            value={formik.values.pickupAddress.locality}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
        </Grid>

        <Grid size={6}>
          <TextField
            fullWidth
            size="small"
            name={`${path}.city`}
            label="City"
            value={formik.values.pickupAddress.city}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
        </Grid>

        <Grid size={6}>
          <TextField
            fullWidth
            size="small"
            name={`${path}.state`}
            label="State"
            value={formik.values.pickupAddress.state}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default BecomeSellerFormStep2;