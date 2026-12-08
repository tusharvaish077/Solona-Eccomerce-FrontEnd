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

import { HomepageSection } from "../../../../types/homepage";
import SectionConfigForm from "../forms/SectionConfigForm";
import SectionScheduleFields, {
  toBackendLocalDateTime,
  toDateTimeLocalValue,
  validateScheduleRange,
} from "../forms/SectionScheduleFields";
import { useAppDispatch } from "../../../../State/Store";
import { updateHomepageSection } from "../../redux/homepageAsyncThunks";

interface Props {
  open: boolean;
  section: HomepageSection | null;
  onClose: () => void;
}

const EditSectionDialog: React.FC<Props> = ({ open, section, onClose }) => {
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState<Partial<HomepageSection>>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (open && section) {
      setFormData({
        ...section,
        startAt: toDateTimeLocalValue(section.startAt) || null,
        endAt: toDateTimeLocalValue(section.endAt) || null,
      });
      setSubmitError(null);
    }
  }, [open, section]);

  const scheduleError = validateScheduleRange(formData.startAt, formData.endAt);
  const isInvalid =
    !formData.title?.trim() || !formData.sectionType || Boolean(scheduleError);

  const handleSave = async () => {
    if (!section || isInvalid || saving) return;

    setSaving(true);
    setSubmitError(null);

    try {
      await dispatch(
        updateHomepageSection({
          id: section.id,
          request: {
            sectionType: formData.sectionType,
            title: formData.title,
            displayOrder: formData.displayOrder,
            enabled: formData.enabled,
            startAt: toBackendLocalDateTime(formData.startAt),
            endAt: toBackendLocalDateTime(formData.endAt),
            config: formData.config,
          },
        })
      ).unwrap();

      onClose();
    } catch (err: any) {
      setSubmitError(
        typeof err === "string" ? err : "Failed to update homepage section."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={saving ? undefined : onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { borderRadius: "16px" } }}
    >
      <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>
        Edit Section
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
          {saving ? <CircularProgress size={20} color="inherit" /> : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditSectionDialog;