import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Button,
  Chip,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import SearchIcon from "@mui/icons-material/Search";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";

import { useAppDispatch, useAppSelector } from "../../../State/Store";
import {
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  createCategory,
  deleteCategory,
  disableCategory,
  enableCategory,
  fetchCategories,
  updateCategory,
} from "../redux/categoryAsyncThunks";

import CategoryForm from "./CategoryForm";
import CategoryManagementSkeleton from "./CategoryManagementSkeleton";

const CategoryManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { categories, loading, error } = useAppSelector(
    (state) => state.category
  );

  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [parentFilter, setParentFilter] = useState<string>("ALL");
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const jwt = localStorage.getItem("jwt");

  useEffect(() => {
    dispatch(fetchCategories(jwt));
  }, [dispatch, jwt]);

  const showToast = (message: string, severity: "success" | "error" = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const parentOptions = useMemo(
    () =>
      [...categories]
        .filter((c) => !c.parentId)
        .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
    [categories]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return [...categories]
      .filter((cat) => {
        const matchesSearch =
          !q ||
          cat.name.toLowerCase().includes(q) ||
          (cat.parentName && cat.parentName.toLowerCase().includes(q));

        if (!matchesSearch) return false;

        if (parentFilter === "ALL") return true;
        if (parentFilter === "ROOTS") return !cat.parentId;
        return String(cat.parentId) === parentFilter;
      })
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  }, [categories, searchQuery, parentFilter]);

  const handleSubmit = async (
    values: CreateCategoryRequest | UpdateCategoryRequest
  ) => {
    try {
      if (editingCategory) {
        await dispatch(
          updateCategory({
            id: editingCategory.id,
            request: values as UpdateCategoryRequest,
            jwt,
          })
        ).unwrap();
        showToast("Category updated successfully");
      } else {
        await dispatch(
          createCategory({
            request: values as CreateCategoryRequest,
            jwt,
          })
        ).unwrap();
        showToast("Category created successfully");
      }

      setShowForm(false);
      setEditingCategory(null);
    } catch (err: any) {
      showToast(
        typeof err === "string" ? err : "Failed to save category",
        "error"
      );
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await dispatch(deleteCategory({ id, jwt })).unwrap();
      showToast("Category deleted");
    } catch (err: any) {
      showToast(
        typeof err === "string" ? err : "Failed to delete category",
        "error"
      );
    }
  };

  const handleToggle = async (category: Category) => {
    try {
      if (category.enabled) {
        await dispatch(disableCategory({ id: category.id, jwt })).unwrap();
        showToast(`${category.name} disabled`);
      } else {
        await dispatch(enableCategory({ id: category.id, jwt })).unwrap();
        showToast(`${category.name} enabled`);
      }
    } catch (err: any) {
      showToast(
        typeof err === "string" ? err : "Failed to update status",
        "error"
      );
    }
  };

  if (loading && categories.length === 0) {
    return <CategoryManagementSkeleton />;
  }

  return (
    <div className="bg-gray-50/50 min-h-screen py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Category Management
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage store departments, subcategories, images, and display order.
            </p>
          </div>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setEditingCategory(null);
              setShowForm(true);
            }}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "0.75rem",
              px: 2.5,
              py: 1.1,
              backgroundColor: teal[600],
              boxShadow: "0 4px 14px 0 rgba(0, 137, 123, 0.25)",
              "&:hover": { backgroundColor: teal[700] },
            }}
          >
            Add Category
          </Button>
        </div>

        {error && (
          <Alert severity="error" sx={{ borderRadius: "12px" }}>
            {error}
          </Alert>
        )}

        {/* Create / Edit Form */}
        {showForm && (
          <Paper
            elevation={0}
            sx={{
              borderRadius: "16px",
              border: "1px solid #e5e7eb",
              overflow: "hidden",
            }}
          >
            <div className="px-5 py-3.5 bg-gray-50/80 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-900">
                {editingCategory
                  ? `Edit Category — ${editingCategory.name}`
                  : "Create New Category"}
              </h2>
            </div>

            <CategoryForm
              categories={categories}
              editingCategory={editingCategory}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingCategory(null);
              }}
            />
          </Paper>
        )}

        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <TextField
            size="small"
            placeholder="Search categories or parent..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ flex: 1, bgcolor: "#fff" }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
          />

          <FormControl size="small" sx={{ minWidth: 220, bgcolor: "#fff" }}>
            <InputLabel id="parent-filter-label">Filter by Hierarchy</InputLabel>
            <Select
              labelId="parent-filter-label"
              value={parentFilter}
              label="Filter by Hierarchy"
              onChange={(e) => setParentFilter(e.target.value)}
            >
              <MenuItem value="ALL">All Categories ({categories.length})</MenuItem>
              <MenuItem value="ROOTS">Root Departments Only</MenuItem>
              {parentOptions.map((parent) => (
                <MenuItem key={parent.id} value={String(parent.id)}>
                  Under: {parent.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        {/* Categories Table or Empty State */}
        {filteredCategories.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <CategoryOutlinedIcon sx={{ fontSize: 28 }} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">
              No matching categories
            </h2>
            <p className="text-sm text-gray-500">
              {categories.length === 0
                ? "Create your first department or subcategory to organize your catalog."
                : "Try adjusting your search text or hierarchy filter."}
            </p>
          </div>
        ) : (
          <Paper
            elevation={0}
            sx={{
              borderRadius: "16px",
              border: "1px solid #e5e7eb",
              overflowX: "auto",
            }}
          >
            <Table>
              <TableHead sx={{ backgroundColor: "#f9fafb" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, color: "#374151" }}>
                    Image
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#374151" }}>
                    Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#374151" }}>
                    Parent
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#374151" }}>
                    Order
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#374151" }}>
                    Status
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontWeight: 700, color: "#374151" }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredCategories.map((category) => (
                  <TableRow
                    key={category.id}
                    hover
                    sx={{ "&:last-child td": { borderBottom: 0 } }}
                  >
                    <TableCell>
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          loading="lazy"
                          className="w-11 h-11 rounded-xl object-cover border border-gray-200"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-[10px] font-medium text-gray-400">
                          No Img
                        </div>
                      )}
                    </TableCell>

                    <TableCell>
                      <span className="font-semibold text-gray-900">
                        {category.name}
                      </span>
                    </TableCell>

                    <TableCell>
                      {category.parentName ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                          {category.parentName}
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-md">
                          Root
                        </span>
                      )}
                    </TableCell>

                    <TableCell>
                      <span className="font-mono text-xs text-gray-600">
                        {category.displayOrder ?? 0}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={category.enabled ? "Enabled" : "Disabled"}
                        color={category.enabled ? "success" : "default"}
                        size="small"
                        sx={{ fontWeight: 600, fontSize: "0.72rem" }}
                      />
                    </TableCell>

                    <TableCell align="right">
                      <div className="inline-flex items-center gap-1">
                        <Tooltip title="Edit category">
                          <IconButton
                            size="small"
                            onClick={() => handleEdit(category)}
                            sx={{
                              color: "text.secondary",
                              "&:hover": {
                                color: teal[700],
                                backgroundColor: teal[50],
                              },
                            }}
                          >
                            <EditOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Button
                          size="small"
                          onClick={() => handleToggle(category)}
                          sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            color: category.enabled ? "text.secondary" : teal[700],
                            "&:hover": { backgroundColor: teal[50] },
                          }}
                        >
                          {category.enabled ? "Disable" : "Enable"}
                        </Button>

                        <Tooltip title="Delete category">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(category.id)}
                            sx={{
                              color: "text.secondary",
                              "&:hover": {
                                color: "#dc2626",
                                backgroundColor: "#fef2f2",
                              },
                            }}
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        )}
      </div>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default CategoryManagement;