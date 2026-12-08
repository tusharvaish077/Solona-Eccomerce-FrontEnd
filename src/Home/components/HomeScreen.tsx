import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@mui/material";
import { teal } from "@mui/material/colors";
import RefreshIcon from "@mui/icons-material/Refresh";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import HomepageRenderer from "./HomepageRenderer";
import HomepageSkeleton from "./HomePageSkeleton";
import { fetchHomepage } from "../../State/customer/customers/homepageAsyncThunks";
import { RootState, AppDispatch } from "../../State/Store";

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { sections, loading, error } = useSelector(
    (state: RootState) => state.homepage
  );

  useEffect(() => {
    dispatch(fetchHomepage());
  }, [dispatch]);

  if (loading && (!sections || sections.length === 0)) {
    return <HomepageSkeleton />;
  }

  if (error && (!sections || sections.length === 0)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 bg-gray-50/50">
        <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-4 shadow-xs">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-50 flex items-center justify-center text-red-600">
            <StorefrontOutlinedIcon sx={{ fontSize: 28 }} />
          </div>
          <h2 className="text-lg font-bold text-gray-900">
            Unable to load storefront
          </h2>
          <p className="text-sm text-gray-500">{error}</p>
          <Button
            variant="contained"
            startIcon={<RefreshIcon />}
            onClick={() => dispatch(fetchHomepage())}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "0.75rem",
              px: 3,
              backgroundColor: teal[600],
              "&:hover": { backgroundColor: teal[700] },
            }}
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return <HomepageRenderer sections={sections} />;
};

export default HomeScreen;