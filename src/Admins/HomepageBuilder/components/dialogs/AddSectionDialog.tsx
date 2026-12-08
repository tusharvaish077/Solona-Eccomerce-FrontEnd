import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { teal } from "@mui/material/colors";

import { useAppDispatch, useAppSelector } from "../../../../State/Store";
import { createHomepageSection } from "../../redux/homepageAsyncThunks";
import SectionConfigForm from "../forms/SectionConfigForm";
import SectionScheduleFields, {
  toBackendLocalDateTime,
  validateScheduleRange,
} from "../forms/SectionScheduleFields";
import { HomepageSection } from "../../../../types/homepage";

interface AddSectionDialogProps {
  open: boolean;
  onClose: () => void;
}

const buildInitialForm = (nextOrder: number): Partial<HomepageSection> => ({
  title: "",
  sectionType: undefined,
  displayOrder: nextOrder,
  enabled: true,
  startAt: null,
  endAt: null,
  config: {},
});

const AddSectionDialog: React.FC<AddSectionDialogProps> = ({
  open,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const sectionCount = useAppSelector(
    (state) => state.homepageAdmin.sections.length
  );

  const [formData, setFormData] = useState<Partial<HomepageSection>>(() =>
    buildInitialForm(sectionCount + 1)
  );
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setFormData(buildInitialForm(sectionCount + 1));
      setSubmitError(null);
    }
  }, [open, sectionCount]);

  const scheduleError = validateScheduleRange(formData.startAt, formData.endAt);
  const isInvalid =
    !formData.title?.trim() || !formData.sectionType || Boolean(scheduleError);

  const handleSave = async () => {
    if (isInvalid || saving) return;

    setSaving(true);
    setSubmitError(null);

    try {
      await dispatch(
        createHomepageSection({
          ...formData,
          startAt: toBackendLocalDateTime(formData.startAt),
          endAt: toBackendLocalDateTime(formData.endAt),
        })
      ).unwrap();

      onClose();
    } catch (err: any) {
      setSubmitError(
        typeof err === "string" ? err : "Failed to create homepage section."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={saving ? undefined : onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{ sx: { borderRadius: "16px" } }}
    >
      <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>
        Add Homepage Section
      </DialogTitle>

      <DialogContent dividers>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: "10px" }}>
            {submitError}
          </Alert>
        )}

        <SectionConfigForm value={formData} onChange={setFormData} />

        <SectionScheduleFields
          startAt={formData.startAt}
          endAt={formData.endAt}
          error={scheduleError}
          onChange={(updates) =>
            setFormData((prev) => ({ ...prev, ...updates }))
          }
        />
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button
          onClick={onClose}
          disabled={saving}
          sx={{ textTransform: "none", fontWeight: 600, color: "text.secondary" }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={isInvalid || saving}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "0.65rem",
            px: 3,
            backgroundColor: teal[600],
            "&:hover": { backgroundColor: teal[700] },
          }}
        >
          {saving ? <CircularProgress size={20} color="inherit" /> : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddSectionDialog;