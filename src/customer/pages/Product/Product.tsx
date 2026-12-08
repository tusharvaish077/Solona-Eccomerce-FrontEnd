import React, { useEffect, useMemo, useState } from "react";
import {
  Button,
  Drawer,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Skeleton,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import { Close, FilterAlt, Inventory2Outlined } from "@mui/icons-material";
import { useParams, useSearchParams } from "react-router-dom";

import FilterSection from "./FilterSection";
import ProductCard from "./ProductCard";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { fetchAllProducts } from "../../../State/customer/ProductSlice";

const Product = () => {
  const dispatch = useAppDispatch();
  const { category } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [sort, setSort] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  const { products, totalPages, totalElements, loading } = useAppSelector(
    (store) => store.product
  );
  const { categories = [] } = useAppSelector((store) => store.category);

  // Resolve active category name for the page header
  const categoryTitle = useMemo(() => {
    if (!category) return "All Products";
    const matched = categories.find(
      (c: any) =>
        String(c.id) === String(category) ||
        String(c.categoryId) === String(category)
    );
    return matched?.name || decodeURIComponent(category).replace(/[-_]/g, " ");
  }, [category, categories]);

  // Reset to page 1 whenever category, filters, or sort changes
  useEffect(() => {
    setPage(1);
  }, [category, searchParams, sort]);

  // Fetch products whenever category, filters, sort, or page changes
  useEffect(() => {
    const [minPrice, maxPrice] = searchParams.get("Price")?.split("-") || [];
    const color = searchParams.get("color") || undefined;
    const discountParam = searchParams.get("Discount");
    const minDiscount = discountParam ? Number(discountParam) : undefined;

    dispatch(
      fetchAllProducts({
        category: category || undefined,
        color,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        minDiscount,
        sort: sort || undefined,
        pageNumber: page - 1,
      })
    );
  }, [dispatch, category, searchParams, sort, page]);

  const handleClearFilters = () => {
    setSearchParams({});
    setSort("");
    setPage(1);
  };

  return (
    <div className="bg-gray-50/40 min-h-screen py-8 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 capitalize">
              {categoryTitle}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {loading
                ? "Loading products..."
                : `${totalElements} ${totalElements === 1 ? "product" : "products"} found`}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* Mobile Filter Trigger */}
            <Button
              variant="outlined"
              startIcon={<FilterAlt />}
              onClick={() => setMobileFilterOpen(true)}
              sx={{
                display: { xs: "inline-flex", lg: "none" },
                textTransform: "none",
                fontWeight: 600,
                borderRadius: "10px",
                color: teal[700],
                borderColor: teal[600],
              }}
            >
              Filters
            </Button>

            {/* Sort Dropdown */}
            <FormControl size="small" sx={{ minWidth: 195, bgcolor: "#fff" }}>
              <InputLabel id="product-sort-label">Sort By</InputLabel>
              <Select
                labelId="product-sort-label"
                value={sort}
                label="Sort By"
                onChange={(e) => setSort(e.target.value)}
              >
                <MenuItem value="">Recommended</MenuItem>
                <MenuItem value="price_low">Price: Low to High</MenuItem>
                <MenuItem value="price_high">Price: High to Low</MenuItem>
                <MenuItem value="discount">Highest Discount</MenuItem>
                <MenuItem value="newest">Newest First</MenuItem>
              </Select>
            </FormControl>
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex gap-6 mt-6 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 sticky top-20">
            <FilterSection />
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
                  >
                    <Skeleton variant="rectangular" animation="wave" height={240} />
                    <div className="p-3.5 space-y-2">
                      <Skeleton variant="text" animation="wave" width="45%" height={16} />
                      <Skeleton variant="text" animation="wave" width="90%" height={20} />
                      <Skeleton variant="text" animation="wave" width="55%" height={22} />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-gray-300 py-16 px-6 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Inventory2Outlined sx={{ fontSize: 28 }} />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">
                  No products found
                </h2>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  Try clearing your active filters or browsing another category.
                </p>
                <Button
                  variant="outlined"
                  onClick={handleClearFilters}
                  sx={{
                    mt: 1,
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: "10px",
                    color: teal[700],
                    borderColor: teal[600],
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                  {products.map((item) => (
                    <ProductCard key={item.id} item={item} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex justify-center pt-10">
                    <Pagination
                      page={page}
                      count={totalPages}
                      onChange={(_, value) => {
                        setPage(value);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      variant="outlined"
                      shape="rounded"
                      color="primary"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        anchor="left"
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        PaperProps={{ sx: { width: 300, p: 2, bgcolor: "#f9fafb" } }}
      >
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="font-bold text-gray-900">Filter Products</span>
          <IconButton size="small" onClick={() => setMobileFilterOpen(false)}>
            <Close fontSize="small" />
          </IconButton>
        </div>
        <FilterSection onFilterApplied={() => setMobileFilterOpen(false)} />
      </Drawer>
    </div>
  );
};

export default Product;