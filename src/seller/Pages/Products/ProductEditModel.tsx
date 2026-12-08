import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
  MenuItem,
  Snackbar,
  Alert,
  Slide,
  SlideProps
} from "@mui/material";
import { useEffect, useState } from "react";
import { useAppSelector } from "../../../State/Store";
import { useAppDispatch } from '../../../State/Store'
import { updateProduct } from "../../../State/seller/sellerProductSlice"
import { fetchBrands } from "../../../Brand/redux/brandAsyncThunk";
import { fetchCategories } from "../../../Admins/Catalog/redux/categoryAsyncThunks";

interface ProductEditModalProps {
  open: boolean;
  onClose: () => void;
  product: any;
}
// Custom slide transition for the "falling" effect from top-right
function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="down" />;
}
export default function ProductEditModal({
  open,
  onClose,
  product
}: ProductEditModalProps) {
const { categories } = useAppSelector(
  state => state.category
);
const dispatch = useAppDispatch();

const handleSave = async () => {
  
  try {
    console.log("form data to be updated", formData);
    await dispatch(
      updateProduct({
        productId: product.id,
        request: formData
      })
    ).unwrap(); // .unwrap() ensures it only triggers success if the thunk succeeds;

    // Show success notification ribbon
      setShowSuccess(true);

      // Close the modal
      onClose();

  } catch (error) {
    console.error("Failed to update product:", error);
  }
};
const { brands } = useAppSelector(
  state => state.brand
);
// State for success notification snackbar
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
  title: "",
  description: "",
  mrpPrice: 0,
  sellingPrice: 0,
  quantity: 0,
  color: "",
  sizes: "",
  categoryId: 0,
  brandId: 0,
  images: [] as string[]
});

useEffect(() => {
  dispatch(fetchBrands());
  if (product) {

    setFormData({
      title: product.title || "",
      description: product.description || "",
      mrpPrice: product.mrpPrice || 0,
      sellingPrice: product.sellingPrice || 0,
      quantity: product.quantity || 0,
      color: product.color || "",
      sizes: product.sizes || "",
      categoryId: product.categoryId || 0,
      brandId: product.brandId || 0,
      images: product.images || []
    });
    console.log(product);

  }

}, [product]);
  return (
    <>
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
    >
      <DialogTitle>Edit Product</DialogTitle>

      <DialogContent>

<DialogContent>

  <Grid container spacing={2} sx={{ mt: 1 }}>

    {/* Images */}
    <Grid size={12}>
      <div className="flex gap-2 flex-wrap">
        {formData.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            className="w-24 h-24 object-cover rounded border"
          />
        ))}
      </div>
    </Grid>

    {/* Title */}
    <Grid size={12}>
      <TextField
        fullWidth
        label="Title"
        value={formData.title}
        onChange={(e) =>
          setFormData({
            ...formData,
            title: e.target.value
          })
        }
      />
    </Grid>

    {/* Description */}
    <Grid size={12}>
      <TextField
        fullWidth
        multiline
        rows={4}
        label="Description"
        value={formData.description}
        onChange={(e) =>
          setFormData({
            ...formData,
            description: e.target.value
          })
        }
      />
    </Grid>

    {/* MRP */}
    <Grid size={{ xs: 12, md: 4 }}>
      <TextField
        fullWidth
        type="number"
        label="MRP Price"
        value={formData.mrpPrice}
        onChange={(e) =>
          setFormData({
            ...formData,
            mrpPrice: Number(e.target.value)
          })
        }
      />
    </Grid>

    {/* Selling Price */}
    <Grid size={{ xs: 12, md: 4 }}>
      <TextField
        fullWidth
        type="number"
        label="Selling Price"
        value={formData.sellingPrice}
        onChange={(e) =>
          setFormData({
            ...formData,
            sellingPrice: Number(e.target.value)
          })
        }
      />
    </Grid>

    {/* Quantity */}
    <Grid size={{ xs: 12, md: 4 }}>
      <TextField
        fullWidth
        type="number"
        label="Quantity"
        value={formData.quantity}
        onChange={(e) =>
          setFormData({
            ...formData,
            quantity: Number(e.target.value)
          })
        }
      />
    </Grid>

    {/* Brand */}
    <Grid size={{ xs: 12, md: 6 }}>
      <TextField
        select
        fullWidth
        label="Brand"
        value={formData.brandId}
        onChange={(e) =>
          setFormData({
            ...formData,
            brandId: Number(e.target.value)
          })
        }
      >
        {brands.map((brand) => (
          <MenuItem
            key={brand.id}
            value={brand.id}
          >
            {brand.name}
          </MenuItem>
        ))}
      </TextField>
    </Grid>

    {/* Category */}
    <Grid size={{ xs: 12, md: 6 }}>
      <TextField
        select
        fullWidth
        label="Category"
        value={formData.categoryId}
        onChange={(e) =>
          setFormData({
            ...formData,
            categoryId: Number(e.target.value)
          })
        }
      >
        {categories.map((category) => (
          <MenuItem
            key={category.id}
            value={category.id}
          >
            {category.name}
          </MenuItem>
        ))}
      </TextField>
    </Grid>

    {/* Color */}
    <Grid size={{ xs: 12, md: 6 }}>
      <TextField
        fullWidth
        label="Color"
        value={formData.color}
        onChange={(e) =>
          setFormData({
            ...formData,
            color: e.target.value
          })
        }
      />
    </Grid>

    {/* Size */}
    <Grid size={{ xs: 12, md: 6 }}>
      <TextField
        fullWidth
        label="Size"
        value={formData.sizes}
        onChange={(e) =>
          setFormData({
            ...formData,
            sizes: e.target.value
          })
        }
      />
    </Grid>

  </Grid>

</DialogContent>
        
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
        {/* Top-Right Falling Notification Ribbon */}
      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        TransitionComponent={SlideTransition}
      >
        <Alert
          onClose={() => setShowSuccess(false)}
          severity="success"
          variant="filled"
          sx={{ width: '100%', backgroundColor: '#2e7d32', color: '#fff', fontWeight: 'bold' }}
        >
          Product updated successfully!
        </Alert>
      </Snackbar>
    </>
  );
}