import React, { useState } from "react";
import {
  Chip,
  CircularProgress,
  IconButton,
  Tooltip,
} from "@mui/material";
import { teal } from "@mui/material/colors";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ScheduleIcon from "@mui/icons-material/Schedule";

import { HomepageSection } from "../../../types/homepage";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import {
  enableHomepageSection,
  disableHomepageSection,
} from "../redux/homepageAsyncThunks";

import EditSectionDialog from "./dialogs/EditSectionDialog";
import DeleteSectionDialog from "./dialogs/DeleteSectionDialog";

interface Props {
  section: HomepageSection;
  index: number;
  total: number;
  isDragging: boolean;
  isDragOver: boolean;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: () => void;
  onDragEnd: () => void;
  onMove: (direction: "up" | "down") => void;
}

const getSectionStatus = (section: HomepageSection) => {
  if (!section.enabled) {
    return { label: "Disabled", color: "default" as const };
  }
  const now = new Date();
  const start = section.startAt ? new Date(section.startAt) : null;
  const end = section.endAt ? new Date(section.endAt) : null;

  if (start && now < start) {
    return { label: "Scheduled", color: "info" as const };
  }
  if (end && now > end) {
    return { label: "Expired", color: "warning" as const };
  }
  return { label: "Live", color: "success" as const };
};

const formatDate = (value?: string | null) => {
  if (!value) return null;
  const date = new Date(value);
  return isNaN(date.getTime())
    ? null
    : date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
};

const HomepageSectionCard: React.FC<Props> = ({
  section,
  index,
  total,
  isDragging,
  isDragOver,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onMove,
}) => {
  const dispatch = useAppDispatch();
  const { updatingSectionId } = useAppSelector((state) => state.homepageAdmin);

  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const isUpdating = updatingSectionId === section.id;
  const status = getSectionStatus(section);
  const startLabel = formatDate(section.startAt);
  const endLabel = formatDate(section.endAt);

  const handleToggle = () => {
    if (isUpdating) return;
    if (section.enabled) {
      dispatch(disableHomepageSection(section.id));
    } else {
      dispatch(enableHomepageSection(section.id));
    }
  };

  return (
    <>
      <div
        draggable
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onDragEnd={onDragEnd}
        className={`group bg-white rounded-2xl border transition-all duration-150 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isDragging
            ? "opacity-40 border-teal-500 scale-[0.99]"
            : isDragOver
              ? "border-teal-600 ring-2 ring-teal-500/20 bg-teal-50/30"
              : "border-gray-200 hover:border-teal-500/40 hover:shadow-xs"
        }`}
      >
        {/* Left: Drag Handle + Order + Info */}
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <Tooltip title="Drag to reorder">
            <div className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-teal-700 pt-0.5 sm:pt-0">
              <DragIndicatorIcon />
            </div>
          </Tooltip>

          <span className="w-7 h-7 rounded-lg bg-gray-100 text-gray-700 text-xs font-bold flex items-center justify-center shrink-0">
            {index + 1}
          </span>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-gray-900 truncate">
                {section.title}
              </h3>
              <Chip
                label={status.label}
                color={status.color}
                size="small"
                sx={{ fontWeight: 600, fontSize: "0.7rem", height: 22 }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
              <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-700">
                {section.sectionType}
              </span>

              {(startLabel || endLabel) && (
                <span className="inline-flex items-center gap-1 text-teal-700 font-medium">
                  <ScheduleIcon sx={{ fontSize: 14 }} />
                  {startLabel ? `From ${startLabel}` : "Immediate"}
                  {endLabel ? ` → ${endLabel}` : ""}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Reorder Arrows & Actions */}
        <div className="flex items-center justify-end gap-1 shrink-0">
          <div className="flex items-center border border-gray-200 rounded-xl mr-1">
            <Tooltip title="Move up">
              <span>
                <IconButton
                  size="small"
                  disabled={index === 0}
                  onClick={() => onMove("up")}
                >
                  <KeyboardArrowUpIcon fontSize="small" />
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title="Move down">
              <span>
                <IconButton
                  size="small"
                  disabled={index === total - 1}
                  onClick={() => onMove("down")}
                >
                  <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
              </span>
            </Tooltip>
          </div>

          <Tooltip title={section.enabled ? "Disable section" : "Enable section"}>
            <IconButton
              size="small"
              onClick={handleToggle}
              disabled={isUpdating}
              sx={{
                color: section.enabled ? teal[700] : "text.secondary",
                "&:hover": { backgroundColor: teal[50] },
              }}
            >
              {isUpdating ? (
                <CircularProgress size={18} color="inherit" />
              ) : section.enabled ? (
                <VisibilityOutlinedIcon fontSize="small" />
              ) : (
                <VisibilityOffOutlinedIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>

          <Tooltip title="Edit section">
            <IconButton
              size="small"
              onClick={() => setOpenEdit(true)}
              sx={{
                color: "text.secondary",
                "&:hover": { color: teal[700], backgroundColor: teal[50] },
              }}
            >
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete section">
            <IconButton
              size="small"
              onClick={() => setOpenDelete(true)}
              sx={{
                color: "text.secondary",
                "&:hover": { color: "#dc2626", backgroundColor: "#fef2f2" },
              }}
            >
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </div>
      </div>

      <EditSectionDialog
        open={openEdit}
        section={section}
        onClose={() => setOpenEdit(false)}
      />

      <DeleteSectionDialog
        open={openDelete}
        sectionId={section.id}
        sectionTitle={section.title}
        onClose={() => setOpenDelete(false)}
      />
    </>
  );
};

export default HomepageSectionCard;