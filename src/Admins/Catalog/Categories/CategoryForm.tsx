import React, { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";
import { useFormik } from "formik";

import {
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest,
} from "../redux/categoryAsyncThunks";
// Adjust this relative path to where uploadToCloudinary lives in your project
import { uploadToCloudinary } from "../../../Util/uploadToCoudinary";

interface Props {
  categories: Category[];
  editingCategory?: Category | null;
  onSubmit: (values: CreateCategoryRequest | UpdateCategoryRequest) => void;
  onCancel: () => void;
}

const CategoryForm: React.FC<Props> = ({
  categories,
  editingCategory,
  onSubmit,
  onCancel,
}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      name: editingCategory?.name || "",
      image: editingCategory?.image || "",
      parentId: editingCategory?.parentId ?? "",
      displayOrder: editingCategory?.displayOrder ?? 0,
      enabled: editingCategory?.enabled ?? true,
    },
    enableReinitialize: true,
    onSubmit: (values) => {
      onSubmit({
        name: values.name.trim(),
        image: values.image?.trim() || undefined,
        parentId: values.parentId === "" ? null : Number(values.parentId),
        displayOrder: Number(values.displayOrder),
        enabled: values.enabled,
      });
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    try {
      const url = await uploadToCloudinary(file);
      if (url) {
        formik.setFieldValue("image", url);
      } else {
        setUploadError("Upload succeeded but no image URL was returned.");
      }
    } catch {
      setUploadError("Failed to upload image. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-4 p-5">
      <TextField
        fullWidth
        label="Category Name"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        required
      />

      {/* Image Upload + Preview + Manual URL */}
      <div className="space-y-3 p-4 rounded-xl border border-gray-200 bg-gray-50/70">
        <div className="flex flex-wrap items-center gap-4">
          {formik.values.image ? (
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200 bg-white shrink-0">
              <img
                src={formik.values.image}
                alt={formik.values.name || "Category preview"}
                className="w-full h-full object-cover"
              />
              <IconButton
                size="small"
                onClick={() => formik.setFieldValue("image", "")}
                sx={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  bgcolor: "rgba(255,255,255,0.9)",
                  "&:hover": { bgcolor: "#fff" },
                }}
              >
                <CloseIcon sx={{ fontSize: 14 }} />
              </IconButton>
            </div>
          ) : (
            <div className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-300 bg-white flex items-center justify-center text-gray-400 shrink-0">
              <AddPhotoAlternateIcon />
            </div>
          )}

          <div className="flex-1 min-w-[200px] space-y-2">
            <Button
              component="label"
              variant="outlined"
              disabled={uploading}
              startIcon={
                uploading ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <AddPhotoAlternateIcon />
                )
              }
              sx={{
                textTransform: "none",
                fontWeight: 600,
                color: teal[700],
                borderColor: teal[600],
                "&:hover": { borderColor: teal[800], bgcolor: teal[50] },
              }}
            >
              {uploading ? "Uploading..." : "Upload Category Image"}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageUpload}
              />
            </Button>

            <p className="text-xs text-gray-500">
              Upload to Cloudinary or paste an image URL below.
            </p>
          </div>
        </div>

        {uploadError && <Alert severity="error">{uploadError}</Alert>}

        <TextField
          fullWidth
          size="small"
          label="Image URL"
          name="image"
          value={formik.values.image}
          onChange={formik.handleChange}
          placeholder="https://..."
          sx={{ bgcolor: "#fff" }}
        />
      </div>

      <FormControl fullWidth>
        <InputLabel>Parent Category</InputLabel>
        <Select
          name="parentId"
          value={formik.values.parentId}
          onChange={formik.handleChange}
          label="Parent Category"
        >
          <MenuItem value="">
            <em>None (Root Category)</em>
          </MenuItem>
          {categories
            .filter((category) => category.id !== editingCategory?.id)
            .map((category) => (
              <MenuItem key={category.id} value={category.id}>
                {category.name}
              </MenuItem>
            ))}
        </Select>
      </FormControl>

      <TextField
        fullWidth
        type="number"
        label="Display Order"
        name="displayOrder"
        value={formik.values.displayOrder}
        onChange={formik.handleChange}
      />

      <FormControl fullWidth>
        <InputLabel>Status</InputLabel>
        <Select
          name="enabled"
          value={formik.values.enabled ? "true" : "false"}
          onChange={(e) =>
            formik.setFieldValue("enabled", e.target.value === "true")
          }
          label="Status"
        >
          <MenuItem value="true">Enabled</MenuItem>
          <MenuItem value="false">Disabled</MenuItem>
        </Select>
      </FormControl>

      <div className="flex gap-3">
        <Button
          type="submit"
          variant="contained"
          disabled={uploading}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            bgcolor: teal[600],
            "&:hover": { bgcolor: teal[700] },
          }}
        >
          {editingCategory ? "Update Category" : "Create Category"}
        </Button>

        <Button
          type="button"
          variant="outlined"
          onClick={onCancel}
          sx={{ textTransform: "none", fontWeight: 600 }}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default CategoryForm;