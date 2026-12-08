import React, { useState } from "react";
import { Button, Divider, Paper } from "@mui/material";
import { teal } from "@mui/material/colors";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";

import SellerAccountForm from "./SellerAccountForm";
import SellerLoginForm from "./SellerLoginForm";
import SellerLogin from "../../../Assets/sellerLogin.jpg";
import { useAppDispatch } from "../../../State/Store";
import { resetSellerAuthState } from "../../../State/seller/sellerAuthSlice";

const BecomeSeller: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const dispatch = useAppDispatch();

  const handleToggleMode = () => {
    dispatch(resetSellerAuthState());
    setIsLogin((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-50/60 py-8 px-4 sm:px-6 lg:px-10 flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Auth / Onboarding Card */}
        <Paper
          elevation={0}
          className="lg:col-span-5 flex flex-col justify-between"
          sx={{
            borderRadius: "20px",
            border: "1px solid #e5e7eb",
            p: { xs: 3, sm: 4.5 },
            bgcolor: "#ffffff",
          }}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                <StorefrontOutlinedIcon />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Solona Seller Hub
                </p>
                <h1 className="text-lg font-bold text-gray-900">
                  {isLogin ? "Sign in to your store" : "Create a seller account"}
                </h1>
              </div>
            </div>

            {isLogin ? (
              <SellerLoginForm />
            ) : (
              <SellerAccountForm onSwitchToLogin={() => setIsLogin(true)} />
            )}
          </div>

          <div className="mt-8 space-y-3">
            <Divider>
              <span className="text-xs text-gray-400">
                {isLogin ? "New to Solona?" : "Already registered?"}
              </span>
            </Divider>

            <Button
              onClick={handleToggleMode}
              fullWidth
              variant="outlined"
              sx={{
                py: 1.2,
                textTransform: "none",
                fontWeight: 600,
                borderRadius: "10px",
                color: teal[700],
                borderColor: teal[600],
                "&:hover": {
                  borderColor: teal[800],
                  bgcolor: teal[50],
                },
              }}
            >
              {isLogin ? "Register as a Seller" : "Back to Seller Login"}
            </Button>
          </div>
        </Paper>

        {/* Right: Visual Panel */}
        <div className="hidden lg:flex lg:col-span-7 relative rounded-3xl overflow-hidden border border-gray-200 bg-gray-900 min-h-[600px]">
          <img
            src={SellerLogin}
            alt="Solona Seller Marketplace"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-900/30 to-transparent flex flex-col justify-end p-10 text-white space-y-3">
            <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/20 border border-teal-400/40 text-teal-200">
              Partner Program
            </span>
            <h2 className="text-3xl font-bold leading-tight">
              Join the Marketplace Revolution
            </h2>
            <p className="text-sm text-gray-200 max-w-md">
              Reach shoppers across Solona, manage your catalog and orders in
              real time, and grow your brand with zero setup friction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BecomeSeller;