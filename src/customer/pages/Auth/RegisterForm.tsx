import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { useFormik } from 'formik';
import {
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
} from '@mui/material';
import { teal } from '@mui/material/colors';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { sendLoginSignupOtp, signup } from '../../../State/AuthSlice';
import { useLocation, useNavigate } from 'react-router-dom';

const COUNTRY_CODES = [
  { code: '+91', label: 'IN (+91)' },
  { code: '+1', label: 'US (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+971', label: 'AE (+971)' },
  { code: '+65', label: 'SG (+65)' },
];

const RegisterForm = () => {
  const { auth } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string })?.from || '/';

  const formik = useFormik({
    initialValues: {
      email: '',
      otp: '',
      fullName: '',
      password: '',
      countryCode: '+91',
      mobile: '',
    },
    onSubmit: async (values) => {
      const payload = {
        fullName: values.fullName,
        email: values.email,
        otp: values.otp,
        password: values.password,
        mobile: `${values.countryCode}${values.mobile}`,
      };
      try {
        await dispatch(signup(payload)).unwrap();
        navigate(redirectTo, { replace: true });
      } catch (err) {
        console.error('Signup failed:', err);
      }
    },
  });

  const handleSendOtp = () => {
    dispatch(sendLoginSignupOtp({ email: formik.values.email, role: 'ROLE_CUSTOMER' }));
  };

  return (
    <div className="w-full">
      <p className="text-center text-sm text-gray-500 mb-6">
        Enter your email to get started with Solona
      </p>

      <div className="space-y-4">
        <TextField
          fullWidth
          size="small"
          name="email"
          label="Email Address"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
        />

        {auth.otpSent && (
          <div className="space-y-4 pt-1">
            <div className="space-y-2">
              <p className="text-xs font-medium text-teal-700 bg-teal-50 border border-teal-100 rounded-lg px-3 py-2">
                Enter the OTP sent to <span className="font-semibold">{formik.values.email}</span>
              </p>
              <TextField
                fullWidth
                size="small"
                name="otp"
                label="OTP"
                value={formik.values.otp}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.otp && Boolean(formik.errors.otp)}
                helperText={formik.touched.otp && formik.errors.otp}
              />
            </div>

            <TextField
              fullWidth
              size="small"
              name="fullName"
              label="Full Name"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.fullName && Boolean(formik.errors.fullName)}
              helperText={formik.touched.fullName && formik.errors.fullName}
            />

            <TextField
              fullWidth
              size="small"
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <div className="flex gap-2">
              <TextField
                select
                size="small"
                name="countryCode"
                label="Country"
                value={formik.values.countryCode}
                onChange={formik.handleChange}
                sx={{ width: '125px', flexShrink: 0 }}
              >
                {COUNTRY_CODES.map((country) => (
                  <MenuItem key={country.code} value={country.code}>
                    {country.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                size="small"
                name="mobile"
                label="Mobile Number"
                type="tel"
                value={formik.values.mobile}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, '');
                  formik.setFieldValue('mobile', digitsOnly);
                }}
                onBlur={formik.handleBlur}
                inputProps={{ maxLength: 10 }}
                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                helperText={formik.touched.mobile && formik.errors.mobile}
              />
            </div>
          </div>
        )}

        <div className="pt-2">
          {!auth.otpSent ? (
            <Button
              onClick={handleSendOtp}
              disabled={auth.loading || !formik.values.email.trim()}
              fullWidth
              variant="contained"
              sx={{
                py: '11px',
                borderRadius: '0.65rem',
                fontWeight: 600,
                textTransform: 'none',
                backgroundColor: teal[600],
                '&:hover': { backgroundColor: teal[700] },
              }}
            >
              {auth.loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                'Send OTP'
              )}
            </Button>
          ) : (
            <Button
              onClick={() => formik.handleSubmit()}
              disabled={auth.loading}
              fullWidth
              variant="contained"
              sx={{
                py: '11px',
                borderRadius: '0.65rem',
                fontWeight: 600,
                textTransform: 'none',
                backgroundColor: teal[600],
                '&:hover': { backgroundColor: teal[700] },
              }}
            >
              {auth.loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                'Create Account'
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;