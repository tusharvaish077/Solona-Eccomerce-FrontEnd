import React from "react";
import { Button, TextField } from "@mui/material";
import { teal } from "@mui/material/colors";
import ScheduleIcon from "@mui/icons-material/Schedule";
import ClearIcon from "@mui/icons-material/Clear";

interface Props {
  startAt?: string | null;
  endAt?: string | null;
  onChange: (updates: { startAt?: string | null; endAt?: string | null }) => void;
  error?: string | null;
}

/** Converts backend ISO LocalDateTime (e.g. "2026-12-05T14:30:00") to datetime-local input value ("2026-12-05T14:30") */
export const toDateTimeLocalValue = (value?: string | null): string => {
  if (!value) return "";
  return value.length >= 16 ? value.slice(0, 16) : value;
};

/** Converts datetime-local input value to Spring Boot LocalDateTime ISO string, or null if empty */
export const toBackendLocalDateTime = (value?: string | null): string | null => {
  if (!value || !value.trim()) return null;
  return value.length === 16 ? `${value}:00` : value;
};

/** Returns an error message if endAt <= startAt, otherwise null */
export const validateScheduleRange = (
  startAt?: string | null,
  endAt?: string | null
): string | null => {
  if (!startAt || !endAt) return null;
  const start = new Date(startAt);
  const end = new Date(endAt);
  if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end <= start) {
    return "End time must be after start time.";
  }
  return null;
};

const SectionScheduleFields: React.FC<Props> = ({
  startAt,
  endAt,
  onChange,
  error,
}) => {
  const startValue = toDateTimeLocalValue(startAt);
  const endValue = toDateTimeLocalValue(endAt);
  const hasSchedule = Boolean(startValue || endValue);

  return (
    <div className="mt-6 p-4 rounded-2xl bg-gray-50/90 border border-gray-200 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ScheduleIcon sx={{ fontSize: 18, color: teal[700] }} />
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Campaign Schedule (Optional)
            </h3>
            <p className="text-xs text-gray-500">
              Leave blank to keep this section always active while enabled.
            </p>
          </div>
        </div>

        {hasSchedule && (
          <Button
            size="small"
            startIcon={<ClearIcon sx={{ fontSize: 15 }} />}
            onClick={() => onChange({ startAt: null, endAt: null })}
            sx={{
              textTransform: "none",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "#dc2626",
              "&:hover": { backgroundColor: "#fef2f2" },
            }}
          >
            Clear Schedule
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Start Date & Time"
          type="datetime-local"
          size="small"
          fullWidth
          value={startValue}
          onChange={(e) =>
            onChange({
              startAt: e.target.value || null,
              endAt: endAt ?? null,
            })
          }
          InputLabelProps={{ shrink: true }}
          sx={{ backgroundColor: "#ffffff", borderRadius: "8px" }}
        />

        <TextField
          label="End Date & Time"
          type="datetime-local"
          size="small"
          fullWidth
          value={endValue}
          error={Boolean(error)}
          helperText={error || " "}
          inputProps={{ min: startValue || undefined }}
          onChange={(e) =>
            onChange({
              startAt: startAt ?? null,
              endAt: e.target.value || null,
            })
          }
          InputLabelProps={{ shrink: true }}
          sx={{ backgroundColor: "#ffffff", borderRadius: "8px" }}
        />
      </div>
    </div>
  );
};

export default SectionScheduleFields;