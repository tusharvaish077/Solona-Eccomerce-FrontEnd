import React, { useMemo, useState } from "react";
import {
  Chip,
  Dialog,
  FormControlLabel,
  IconButton,
  Switch,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import CloseIcon from "@mui/icons-material/Close";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import TabletMacOutlinedIcon from "@mui/icons-material/TabletMacOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";

import { HomepageSection } from "../../../../types/homepage";
// Adjust this relative path to match where HomepageRenderer.tsx lives in your project
import HomepageRenderer from "../../../../Home/components/HomepageRenderer";
interface Props {
  open: boolean;
  onClose: () => void;
  sections: HomepageSection[];
}

type ViewportMode = "desktop" | "tablet" | "mobile";

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: "w-full",
  tablet: "w-[768px]",
  mobile: "w-[390px]",
};

const isCurrentlyLive = (section: HomepageSection, now: Date) => {
  if (!section.enabled) return false;
  const start = section.startAt ? new Date(section.startAt) : null;
  const end = section.endAt ? new Date(section.endAt) : null;

  if (start && now < start) return false;
  if (end && now > end) return false;
  return true;
};

const HomepagePreviewModal: React.FC<Props> = ({
  open,
  onClose,
  sections,
}) => {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [showAllSections, setShowAllSections] = useState<boolean>(false);

  const previewSections = useMemo(() => {
    const now = new Date();
    if (showAllSections) {
      // Force enabled=true in memory so HomepageRenderer displays scheduled/disabled drafts
      return sections.map((s) => ({ ...s, enabled: true }));
    }
    return sections.filter((s) => isCurrentlyLive(s, now));
  }, [sections, showAllSections]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen
      PaperProps={{
        sx: { backgroundColor: "#e5e7eb" },
      }}
    >
      {/* Top Preview Toolbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4 shadow-2xs">
        {/* Left: Title & Count */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <StorefrontOutlinedIcon fontSize="small" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-gray-900 truncate">
                Storefront Live Preview
              </h2>
              <Chip
                label={`${previewSections.length} ${
                  previewSections.length === 1 ? "section" : "sections"
                }`}
                size="small"
                sx={{
                  backgroundColor: teal[50],
                  color: teal[800],
                  fontWeight: 600,
                  fontSize: "0.72rem",
                  height: 22,
                }}
              />
            </div>
            <p className="text-xs text-gray-500 hidden sm:block">
              {showAllSections
                ? "Showing all sections (including scheduled & disabled)"
                : "Showing only active sections visible to customers right now"}
            </p>
          </div>
        </div>

        {/* Center: Viewport Switcher */}
        <ToggleButtonGroup
          value={viewport}
          exclusive
          size="small"
          onChange={(_, next) => {
            if (next) setViewport(next);
          }}
          sx={{
            display: { xs: "none", md: "inline-flex" },
            "& .MuiToggleButton-root.Mui-selected": {
              backgroundColor: teal[50],
              color: teal[700],
              borderColor: teal[300],
            },
          }}
        >
          <ToggleButton value="desktop" aria-label="Desktop view">
            <Tooltip title="Desktop (100%)">
              <DesktopWindowsOutlinedIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="tablet" aria-label="Tablet view">
            <Tooltip title="Tablet (768px)">
              <TabletMacOutlinedIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="mobile" aria-label="Mobile view">
            <Tooltip title="Mobile (390px)">
              <PhoneIphoneOutlinedIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
        </ToggleButtonGroup>

        {/* Right: Mode Switch & Close */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <FormControlLabel
            control={
              <Switch
                size="small"
                checked={showAllSections}
                onChange={(e) => setShowAllSections(e.target.checked)}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": { color: teal[600] },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: teal[600],
                  },
                }}
              />
            }
            label={
              <span className="text-xs sm:text-sm font-medium text-gray-700">
                Show All
              </span>
            }
            sx={{ mr: 0 }}
          />

          <Tooltip title="Close preview">
            <IconButton
              onClick={onClose}
              aria-label="Close preview"
              sx={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                "&:hover": { backgroundColor: "#f3f4f6" },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </div>
      </header>

      {/* Preview Canvas */}
      <div className="flex-1 overflow-auto p-3 sm:p-6 flex justify-center">
        <div
          className={`${VIEWPORT_WIDTHS[viewport]} max-w-full bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden transition-all duration-300 h-fit min-h-full`}
        >
          {previewSections.length === 0 ? (
            <div className="py-24 px-6 text-center space-y-2">
              <p className="text-base font-semibold text-gray-800">
                No active sections to display
              </p>
              <p className="text-sm text-gray-500">
                Enable a section or toggle <strong>Show All</strong> above to
                preview scheduled and disabled blocks.
              </p>
            </div>
          ) : (
            <HomepageRenderer sections={previewSections} />
          )}
        </div>
      </div>
    </Dialog>
  );
};

export default HomepagePreviewModal;