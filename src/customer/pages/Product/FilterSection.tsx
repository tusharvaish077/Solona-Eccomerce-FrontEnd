import React, { useState } from "react";
import {
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import { useSearchParams } from "react-router-dom";
import { colors } from "../../../data/Filter/colors";
import { price } from "../../../data/Filter/price";
import { discount } from "../../../data/Filter/discount";

interface Props {
  onFilterApplied?: () => void;
}

const FilterSection: React.FC<Props> = ({ onFilterApplied }) => {
  const [expandColor, setExpandColor] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedColor = searchParams.get("color") || "";
  const selectedPrice = searchParams.get("Price") || "";
  const selectedDiscount = searchParams.get("Discount") || "";
  const hasActiveFilters = Boolean(selectedColor || selectedPrice || selectedDiscount);

  const updateFilterParams = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set(name, value);
    } else {
      nextParams.delete(name);
    }

    setSearchParams(nextParams);
    onFilterApplied?.();
  };

  const clearAllFilters = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("color");
    nextParams.delete("Price");
    nextParams.delete("Discount");
    setSearchParams(nextParams);
    onFilterApplied?.();
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5">
        <span className="text-sm font-bold uppercase tracking-wider text-gray-800">
          Filters
        </span>
        {hasActiveFilters && (
          <Button
            onClick={clearAllFilters}
            size="small"
            sx={{
              textTransform: "none",
              fontWeight: 600,
              color: teal[700],
              minWidth: "auto",
              "&:hover": { backgroundColor: teal[50] },
            }}
          >
            Clear all
          </Button>
        )}
      </div>

      <Divider />

      <div className="p-5 space-y-6">
        {/* Color */}
        <section>
          <FormControl fullWidth>
            <FormLabel
              id="color-filter"
              sx={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: teal[700],
                mb: 1,
                "&.Mui-focused": { color: teal[700] },
              }}
            >
              Color
            </FormLabel>
            <RadioGroup
              aria-labelledby="color-filter"
              name="color"
              value={selectedColor}
              onChange={updateFilterParams}
            >
              {colors
                .slice(0, expandColor ? colors.length : 5)
                .map((item) => (
                  <FormControlLabel
                    key={item.name}
                    value={item.name}
                    control={
                      <Radio
                        size="small"
                        sx={{
                          "&.Mui-checked": { color: teal[600] },
                        }}
                      />
                    }
                    label={
                      <div className="flex items-center gap-2.5 text-sm text-gray-700">
                        <span
                          style={{ backgroundColor: item.hex }}
                          className="h-4 w-4 rounded-full border border-gray-300 shrink-0"
                        />
                        <span>{item.name}</span>
                      </div>
                    }
                  />
                ))}
            </RadioGroup>
          </FormControl>

          {colors.length > 5 && (
            <Button
              size="small"
              onClick={() => setExpandColor((prev) => !prev)}
              sx={{
                mt: 0.5,
                textTransform: "none",
                fontWeight: 600,
                color: teal[700],
                px: 0,
              }}
            >
              {expandColor ? "Show less" : `+${colors.length - 5} more`}
            </Button>
          )}
        </section>

        <Divider />

        {/* Price */}
        <section>
          <FormControl fullWidth>
            <FormLabel
              id="price-filter"
              sx={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: teal[700],
                mb: 1,
                "&.Mui-focused": { color: teal[700] },
              }}
            >
              Price
            </FormLabel>
            <RadioGroup
              aria-labelledby="price-filter"
              name="Price"
              value={selectedPrice}
              onChange={updateFilterParams}
            >
              {price.map((item) => (
                <FormControlLabel
                  key={item.name}
                  value={item.value}
                  control={
                    <Radio
                      size="small"
                      sx={{ "&.Mui-checked": { color: teal[600] } }}
                    />
                  }
                  label={<span className="text-sm text-gray-700">{item.name}</span>}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </section>

        <Divider />

        {/* Discount */}
        <section>
          <FormControl fullWidth>
            <FormLabel
              id="discount-filter"
              sx={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: teal[700],
                mb: 1,
                "&.Mui-focused": { color: teal[700] },
              }}
            >
              Discount
            </FormLabel>
            <RadioGroup
              aria-labelledby="discount-filter"
              name="Discount"
              value={selectedDiscount}
              onChange={updateFilterParams}
            >
              {discount.map((item) => (
                <FormControlLabel
                  key={item.name}
                  value={item.value}
                  control={
                    <Radio
                      size="small"
                      sx={{ "&.Mui-checked": { color: teal[600] } }}
                    />
                  }
                  label={<span className="text-sm text-gray-700">{item.name}</span>}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </section>
      </div>
    </div>
  );
};

export default FilterSection;