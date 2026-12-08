import React, { useState, useEffect, useMemo } from "react";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Drawer,
  IconButton,
  Skeleton,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import {
  FavoriteBorder,
  ShoppingBagOutlined,
  StorefrontOutlined,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import CategorySheet from "./CategorySheet";
import DrawerList from "./DrawerList";

import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { fetchCategories } from "../../../Admins/Catalog/redux/categoryAsyncThunks";

const CATEGORY_SKELETON_WIDTHS = [56, 72, 92, 68, 84];

const Navbar: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { seller, auth, category, cart, wishlist } = useAppSelector(
    (store) => store
  );
  const isLarge = useMediaQuery(theme.breakpoints.up("lg"));

  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [showCategorySheet, setShowCategorySheet] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    dispatch(fetchCategories(localStorage.getItem("jwt") || null));
  }, [dispatch]);

  const rootCategories = useMemo(
    () =>
      (category.categories || [])
        .filter((item) => item.parentId === null && item.enabled)
        .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
    [category.categories]
  );

  const isCategoriesLoading =
    Boolean(category.loading) && rootCategories.length === 0;

  const isAuthLoading =
    Boolean(auth.loading) && !auth.user && Boolean(localStorage.getItem("jwt"));

  const cartItemCount =
    cart.cart?.totalItem || cart.cart?.cartItems?.length || 0;
  const wishlistCount = wishlist.wishlist?.product?.length || 0;
  const isSeller = Boolean(seller.profile?.id || seller.profile);

  const toggleDrawer = (newOpen?: boolean) => {
    if (typeof newOpen === "boolean") {
      setDrawerOpen(newOpen);
    } else {
      setDrawerOpen((prev) => !prev);
    }
  };

  const handleCategoryMouseEnter = (categoryId: number) => {
    setSelectedCategory(categoryId);
    setShowCategorySheet(true);
  };

  const handleNavbarMouseLeave = () => {
    setShowCategorySheet(false);
    setSelectedCategory(null);
  };

  const userInitial =
    auth.user?.fullName?.trim().charAt(0).toUpperCase() || "U";

  return (
    <>
      <Box
        component="header"
        onMouseLeave={handleNavbarMouseLeave}
        className="sticky top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-2xs"
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-10 h-[70px]">
          {/* ================= LEFT: BRAND & CATEGORIES ================= */}
          <div className="flex items-center gap-6 lg:gap-9 min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              {!isLarge && (
                <IconButton
                  onClick={() => toggleDrawer(true)}
                  aria-label="Open navigation menu"
                  sx={{ color: "text.primary" }}
                >
                  <MenuIcon />
                </IconButton>
              )}

              <button
                type="button"
                onClick={() => navigate("/")}
                className="logo flex items-center gap-1.5 cursor-pointer text-left focus:outline-none group"
              >
                <span className="text-xl md:text-2xl font-extrabold tracking-tight text-teal-700 group-hover:text-teal-800 transition-colors">
                  Solona
                </span>
                <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-widest text-gray-400 mt-1">
                  Store
                </span>
              </button>
            </div>

            {/* Desktop Categories */}
            {isLarge && (
              <nav aria-label="Main categories">
                <ul className="flex items-center gap-1 font-medium text-gray-700">
                  {isCategoriesLoading
                    ? CATEGORY_SKELETON_WIDTHS.map((width, idx) => (
                        <li key={idx} className="px-3.5 py-6 flex items-center">
                          <Skeleton
                            variant="rounded"
                            animation="wave"
                            width={width}
                            height={18}
                            sx={{ borderRadius: "6px" }}
                          />
                        </li>
                      ))
                    : rootCategories.map((item) => {
                        const isActive =
                          showCategorySheet && selectedCategory === item.id;
                        return (
                          <li
                            key={item.id}
                            onMouseEnter={() =>
                              handleCategoryMouseEnter(item.id)
                            }
                            className={`mainCategory relative cursor-pointer flex items-center px-3.5 h-[70px] text-sm font-semibold whitespace-nowrap transition-colors ${
                              isActive
                                ? "text-teal-700"
                                : "text-gray-700 hover:text-teal-700"
                            }`}
                          >
                            {item.name}
                            <span
                              className={`absolute bottom-0 left-3 right-3 h-[2.5px] rounded-t-full bg-teal-600 transition-all duration-200 ${
                                isActive
                                  ? "opacity-100 scale-x-100"
                                  : "opacity-0 scale-x-0"
                              }`}
                            />
                          </li>
                        );
                      })}
                </ul>
              </nav>
            )}
          </div>

          {/* ================= RIGHT: ACTIONS & ACCOUNT ================= */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3.5 shrink-0">
            {/* Search */}
            <Tooltip title="Search products">
              <IconButton
                onClick={() => navigate("/search")}
                aria-label="Search products"
                sx={{
                  color: "text.primary",
                  "&:hover": { backgroundColor: teal[50], color: teal[700] },
                }}
              >
                <SearchIcon sx={{ fontSize: 23 }} />
              </IconButton>
            </Tooltip>

            {/* Wishlist */}
            <Tooltip title="Wishlist">
              <IconButton
                onClick={() => navigate("/wishlist")}
                aria-label="Wishlist"
                sx={{
                  color: "text.primary",
                  "&:hover": { backgroundColor: teal[50], color: teal[700] },
                }}
              >
                <Badge
                  badgeContent={wishlistCount}
                  max={99}
                  sx={{
                    "& .MuiBadge-badge": {
                      backgroundColor: teal[600],
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      minWidth: 18,
                      height: 18,
                    },
                  }}
                >
                  <FavoriteBorder sx={{ fontSize: 23 }} />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Cart / Bag */}
            <Tooltip title="Shopping Bag">
              <IconButton
                onClick={() => navigate("/cart")}
                aria-label="Shopping Bag"
                sx={{
                  color: "text.primary",
                  "&:hover": { backgroundColor: teal[50], color: teal[700] },
                }}
              >
                <Badge
                  badgeContent={cartItemCount}
                  max={99}
                  sx={{
                    "& .MuiBadge-badge": {
                      backgroundColor: teal[600],
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      minWidth: 18,
                      height: 18,
                    },
                  }}
                >
                  <ShoppingBagOutlined sx={{ fontSize: 23 }} />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Authentication / Profile */}
            {isAuthLoading ? (
              <div className="flex items-center gap-2 px-2">
                <Skeleton
                  variant="circular"
                  animation="wave"
                  width={30}
                  height={30}
                />
                <Skeleton
                  variant="rounded"
                  animation="wave"
                  width={76}
                  height={18}
                  className="hidden lg:block"
                  sx={{ borderRadius: "6px" }}
                />
              </div>
            ) : auth.user ? (
              <Button
                onClick={() => navigate("/account/orders")}
                sx={{
                  textTransform: "none",
                  borderRadius: "9999px",
                  px: { xs: 0.75, lg: 1.5 },
                  py: 0.6,
                  minWidth: "auto",
                  color: "#111827",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f9fafb",
                  "&:hover": {
                    backgroundColor: teal[50],
                    borderColor: teal[300],
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 28,
                    height: 28,
                    bgcolor: teal[600],
                    fontSize: "0.8rem",
                    fontWeight: 700,
                  }}
                  src="/Icons/Screenshot 2025-07-09 211247.png"
                  alt={auth.user.fullName || "User"}
                >
                  {userInitial}
                </Avatar>
                <span className="hidden lg:inline-block ml-2 text-sm font-semibold text-gray-800 max-w-[120px] truncate">
                  {auth.user.fullName}
                </span>
              </Button>
            ) : (
              <Button
                onClick={() => navigate("/login")}
                variant="contained"
                disableElevation
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "0.75rem",
                  px: 2.5,
                  py: 0.85,
                  backgroundColor: teal[600],
                  "&:hover": { backgroundColor: teal[700] },
                }}
              >
                Login
              </Button>
            )}

            {/* Seller CTA */}
            {isLarge && (
              <Button
                onClick={() =>
                  navigate(isSeller ? "/seller" : "/become-seller")
                }
                variant="outlined"
                startIcon={<StorefrontOutlined sx={{ fontSize: 18 }} />}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "0.75rem",
                  px: 2,
                  py: 0.8,
                  color: teal[700],
                  borderColor: teal[600],
                  "&:hover": {
                    borderColor: teal[800],
                    backgroundColor: teal[50],
                  },
                }}
              >
                {isSeller ? "Seller Dashboard" : "Become Seller"}
              </Button>
            )}
          </div>
        </div>

        {/* ================= DESKTOP CATEGORY SHEET ================= */}
        {isLarge && showCategorySheet && selectedCategory !== null && (
          <div
            onMouseEnter={() => setShowCategorySheet(true)}
            onMouseLeave={handleNavbarMouseLeave}
            className="categorySheet absolute top-[70px] left-1/2 -translate-x-1/2 w-[min(92vw,1200px)] bg-white border border-t-0 border-gray-200 rounded-b-2xl shadow-xl overflow-hidden"
          >
            <CategorySheet
              selectedCategory={selectedCategory}
              setShowCategorySheet={setShowCategorySheet}
            />
          </div>
        )}
      </Box>

      {/* ================= MOBILE DRAWER ================= */}
      <Drawer
        open={drawerOpen}
        onClose={() => toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: 290,
            borderTopRightRadius: "16px",
            borderBottomRightRadius: "16px",
          },
        }}
      >
        <DrawerList toggleDrawer={toggleDrawer} />
      </Drawer>
    </>
  );
};

export default Navbar;