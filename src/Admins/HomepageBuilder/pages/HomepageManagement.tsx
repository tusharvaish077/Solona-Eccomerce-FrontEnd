import React, { useEffect, useState } from "react";
import { Alert, Button, Snackbar } from "@mui/material";
import { teal } from "@mui/material/colors";
import AddIcon from "@mui/icons-material/Add";
import ViewAgendaOutlinedIcon from "@mui/icons-material/ViewAgendaOutlined";
// 1. Add these imports at the top of HomepageManagement.tsx:
import PreviewOutlinedIcon from "@mui/icons-material/PreviewOutlined";
import HomepagePreviewModal from "../components/dialogs/HomepagePriviewModal";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import {
  fetchHomepageSections,
  reorderHomepageSections,
} from "../redux/homepageAsyncThunks";

import HomepageSectionCard from "../components/HomepageSectionCard";
import HomepageAdminSkeleton from "../components/HomePageAdminSkeleton";
import AddSectionDialog from "../components/dialogs/AddSectionDialog";

const HomepageManagement = () => {
  const dispatch = useAppDispatch();
  const { sections, loading, reordering, error } = useAppSelector(
    (state) => state.homepageAdmin
  );

  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openPreview, setOpenPreview] = useState(false);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  useEffect(() => {
    dispatch(fetchHomepageSections());
  }, [dispatch]);

  const commitReorder = async (fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= sections.length) return;

    const updated = [...sections];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);

    const orderedIds = updated.map((s) => s.id);

    try {
      await dispatch(reorderHomepageSections(orderedIds)).unwrap();
      setSnackbar({
        open: true,
        message: "Homepage layout order saved",
        severity: "success",
      });
    } catch {
      setSnackbar({
        open: true,
        message: "Failed to save new order. Changes reverted.",
        severity: "error",
      });
    }
  };

  if (loading && sections.length === 0) {
    return <HomepageAdminSkeleton />;
  }

  return (
    <div className="bg-gray-50/50 min-h-screen py-8 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Homepage Builder
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Drag sections to reorder your storefront layout.{" "}
              {reordering && (
                <span className="text-teal-700 font-medium">Saving order...</span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
                variant="outlined"
                startIcon={<PreviewOutlinedIcon />}
                disabled={sections.length === 0}
                onClick={() => setOpenPreview(true)}
                sx={{
                textTransform: "none",
                fontWeight: 600,
                borderRadius: "0.75rem",
                px: 2.25,
                py: 1.05,
                color: teal[700],
                borderColor: teal[600],
                "&:hover": {
                    borderColor: teal[800],
                    backgroundColor: teal[50],
                },
                }}
            >
                Live Preview
            </Button>

            <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setOpenAddDialog(true)}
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
                Add Section
            </Button>
            </div>
        </div>

        {error && (
          <Alert severity="error" sx={{ borderRadius: "12px" }}>
            {error}
          </Alert>
        )}

        {/* Section List or Empty State */}
        {sections.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
              <ViewAgendaOutlinedIcon sx={{ fontSize: 28 }} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">
              No homepage sections yet
            </h2>
            <p className="text-sm text-gray-500">
              Add your first Hero Banner, Flash Sale, or Product Carousel to
              start building your storefront.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sections.map((section, index) => (
              <HomepageSectionCard
                key={section.id}
                section={section}
                index={index}
                total={sections.length}
                isDragging={draggedIdx === index}
                isDragOver={dragOverIdx === index && draggedIdx !== index}
                onDragStart={() => setDraggedIdx(index)}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dragOverIdx !== index) setDragOverIdx(index);
                }}
                onDrop={() => {
                  if (draggedIdx !== null) {
                    commitReorder(draggedIdx, index);
                  }
                  setDraggedIdx(null);
                  setDragOverIdx(null);
                }}
                onDragEnd={() => {
                  setDraggedIdx(null);
                  setDragOverIdx(null);
                }}
                onMove={(dir) =>
                  commitReorder(index, dir === "up" ? index - 1 : index + 1)
                }
              />
            ))}
          </div>
        )}
      </div>

      <AddSectionDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
      />
        <HomepagePreviewModal
        open={openPreview}
        onClose={() => setOpenPreview(false)}
        sections={sections}
        />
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

export default HomepageManagement;