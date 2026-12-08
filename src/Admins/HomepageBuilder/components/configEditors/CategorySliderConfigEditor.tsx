import React, { useMemo } from "react";
import {
  Box,
  Chip,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import { useAppSelector } from "../../../../State/Store";

interface Props {
  config: Record<string, any>;
  onChange: (config: Record<string, any>) => void;
}

type CategoryMode = "ROOTS" | "CHILDREN_OF" | "CUSTOM_PICK";
type LayoutStyle = "EDITORIAL_CARDS" | "CIRCULAR_TILES";

const getParentId = (cat: any): number | null =>
  cat.parentId ?? cat.parent?.id ?? null;

const CategorySliderConfigEditor: React.FC<Props> = ({ config, onChange }) => {
  const { categories = [] } = useAppSelector((state) => state.category);

  const mode: CategoryMode = config.mode || "ROOTS";
  const layoutStyle: LayoutStyle = config.layoutStyle || "EDITORIAL_CARDS";
  const selectedIds: number[] = Array.isArray(config.categoryIds)
    ? config.categoryIds.map(Number)
    : [];

  const enabledCategories = useMemo(
    () =>
      categories
        .filter((c: any) => c.enabled !== false)
        .sort((a: any, b: any) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
    [categories]
  );

  // Categories that can act as parents (root or level-2 categories)
  const parentOptions = useMemo(() => {
    const categoryMap = new Map(enabledCategories.map((c: any) => [c.id, c]));
    return enabledCategories.filter((c: any) => {
      const pid = getParentId(c);
      if (pid === null) return true;
      const parent = categoryMap.get(pid);
      return parent && getParentId(parent) === null;
    });
  }, [enabledCategories]);

  const categoryMap = useMemo(
    () => new Map(enabledCategories.map((c: any) => [c.id, c])),
    [enabledCategories]
  );

  const updateConfig = (patch: Record<string, any>) => {
    onChange({
      ...config,
      ...patch,
    });
  };

  return (
    <Box
      className="p-4 rounded-2xl bg-gray-50/90 border border-gray-200"
      display="flex"
      flexDirection="column"
      gap={2.5}
    >
      <Typography variant="subtitle2" fontWeight={700} color="text.primary">
        Category Slider Settings
      </Typography>

      {/* Display Mode */}
      <FormControl fullWidth size="small" sx={{ bgcolor: "#fff" }}>
        <InputLabel>Category Source Mode</InputLabel>
        <Select
          value={mode}
          label="Category Source Mode"
          onChange={(e) => {
            const nextMode = e.target.value as CategoryMode;
            updateConfig({
              mode: nextMode,
              parentId: nextMode === "CHILDREN_OF" ? config.parentId ?? "" : null,
              categoryIds: nextMode === "CUSTOM_PICK" ? selectedIds : [],
            });
          }}
        >
          <MenuItem value="ROOTS">
            Top-Level Departments (Roots)
          </MenuItem>
          <MenuItem value="CHILDREN_OF">
            Subcategories of a Parent Category
          </MenuItem>
          <MenuItem value="CUSTOM_PICK">
            Hand-Picked Categories (Custom)
          </MenuItem>
        </Select>
      </FormControl>

      {/* Mode: CHILDREN_OF -> Parent Category Selector */}
      {mode === "CHILDREN_OF" && (
        <FormControl fullWidth size="small" sx={{ bgcolor: "#fff" }}>
          <InputLabel>Parent Category</InputLabel>
          <Select
            value={config.parentId ?? ""}
            label="Parent Category"
            onChange={(e) => updateConfig({ parentId: Number(e.target.value) })}
          >
            {parentOptions.map((cat: any) => {
              const isRoot = getParentId(cat) === null;
              return (
                <MenuItem key={cat.id} value={cat.id}>
                  {isRoot ? cat.name : `↳ ${cat.name}`}
                </MenuItem>
              );
            })}
          </Select>
        </FormControl>
      )}

      {/* Mode: CUSTOM_PICK -> Multi-Select Category Picker */}
      {mode === "CUSTOM_PICK" && (
        <FormControl fullWidth size="small" sx={{ bgcolor: "#fff" }}>
          <InputLabel>Select Categories</InputLabel>
          <Select
            multiple
            value={selectedIds}
            onChange={(e) => {
              const val = e.target.value;
              const nextIds = (typeof val === "string" ? val.split(",") : val).map(
                Number
              );
              updateConfig({ categoryIds: nextIds });
            }}
            input={<OutlinedInput label="Select Categories" />}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {(selected as number[]).map((id) => (
                  <Chip
                    key={id}
                    size="small"
                    label={categoryMap.get(id)?.name ?? `#${id}`}
                    sx={{
                      bgcolor: teal[50],
                      color: teal[800],
                      fontWeight: 600,
                    }}
                  />
                ))}
              </Box>
            )}
          >
            {enabledCategories.map((cat: any) => {
              const parentId = getParentId(cat);
              const parentName = parentId ? categoryMap.get(parentId)?.name : null;
              return (
                <MenuItem key={cat.id} value={cat.id}>
                  {parentName ? `${parentName} › ${cat.name}` : cat.name}
                </MenuItem>
              );
            })}
          </Select>
        </FormControl>
      )}

      {/* Layout Style & Limit */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormControl fullWidth size="small" sx={{ bgcolor: "#fff" }}>
          <InputLabel>Card Layout Style</InputLabel>
          <Select
            value={layoutStyle}
            label="Card Layout Style"
            onChange={(e) => updateConfig({ layoutStyle: e.target.value })}
          >
            <MenuItem value="EDITORIAL_CARDS">
              Editorial Photo Cards (Best for 4–8 items)
            </MenuItem>
            <MenuItem value="CIRCULAR_TILES">
              Circular Tiles (Best for 6–12 subcategories)
            </MenuItem>
          </Select>
        </FormControl>

        <TextField
          type="number"
          size="small"
          label="Max Categories to Show"
          value={config.limit ?? 8}
          inputProps={{ min: 1, max: 24 }}
          onChange={(e) =>
            updateConfig({ limit: Math.max(1, Number(e.target.value) || 1) })
          }
          sx={{ bgcolor: "#fff" }}
        />
      </div>

      <FormControlLabel
        control={
          <Switch
            checked={config.showCategoryName !== false}
            onChange={(e) =>
              updateConfig({ showCategoryName: e.target.checked })
            }
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": { color: teal[600] },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: teal[600],
              },
            }}
          />
        }
        label="Show Category Name"
      />
    </Box>
  );
};

export default CategorySliderConfigEditor;