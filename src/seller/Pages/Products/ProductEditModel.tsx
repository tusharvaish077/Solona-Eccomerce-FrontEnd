import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
  MenuItem
} from "@mui/material";
import { useEffect, useState } from "react";
import { useAppSelector } from "../../../State/Store";
import { useAppDispatch } from '../../../State/Store'
import { updateProduct } from "../../../State/seller/sellerProductSlice"

interface ProductEditModalProps {
  open: boolean;
  onClose: () => void;
  product: any;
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

    await dispatch(
      updateProduct({
        productId: product.id,
        request: formData
      })
    );

    onClose();

  } catch (error) {
    console.error(error);
  }
};
const { brands } = useAppSelector(
  state => state.brand
);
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

  if (product) {

    setFormData({
      title: product.title || "",
      description: product.description || "",
      mrpPrice: product.mrpPrice || 0,
      sellingPrice: product.sellingPrice || 0,
      quantity: product.quantity || 0,
      color: product.color || "",
      sizes: product.sizes || "",
      categoryId: product.category?.id || 0,
      brandId: product.brand?.id || 0,
      images: product.images || []
    });

  }

}, [product]);
  return (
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
  );
}