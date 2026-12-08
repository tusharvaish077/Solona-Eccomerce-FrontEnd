import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HomepageSection } from "../../../types/homepage";
import {
  fetchHomepageSections,
  createHomepageSection,
  updateHomepageSection,
  deleteHomepageSection,
  enableHomepageSection,
  disableHomepageSection,
  reorderHomepageSections,
} from "./homepageAsyncThunks";

interface HomepageAdminState {
  sections: HomepageSection[];
  previousSections: HomepageSection[] | null;
  loading: boolean;
  reordering: boolean;
  updatingSectionId: number | null;
  error: string | null;
}

const initialState: HomepageAdminState = {
  sections: [],
  previousSections: null,
  loading: false,
  reordering: false,
  updatingSectionId: null,
  error: null,
};

const homepageAdminSlice = createSlice({
  name: "homepage",
  initialState,
  reducers: {
    clearHomepageAdminError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all sections
      .addCase(fetchHomepageSections.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchHomepageSections.fulfilled,
        (state, action: PayloadAction<HomepageSection[]>) => {
          state.loading = false;
          state.sections = [...action.payload].sort(
            (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
          );
        }
      )
      .addCase(fetchHomepageSections.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch sections";
      })

      // Create section
      .addCase(createHomepageSection.fulfilled, (state, action) => {
        state.sections.push(action.payload);
        state.sections.sort(
          (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
        );
      })

      // Update section
      .addCase(updateHomepageSection.pending, (state, action) => {
        state.updatingSectionId = action.meta.arg.id;
      })
      .addCase(updateHomepageSection.fulfilled, (state, action) => {
        state.sections = state.sections.map((section) =>
          section.id === action.payload.id ? action.payload : section
        );
        state.updatingSectionId = null;
      })
      .addCase(updateHomepageSection.rejected, (state) => {
        state.updatingSectionId = null;
      })

      // Delete section
      .addCase(deleteHomepageSection.pending, (state, action) => {
        state.updatingSectionId = action.meta.arg;
      })
      .addCase(deleteHomepageSection.fulfilled, (state, action) => {
        state.sections = state.sections.filter(
          (section) => section.id !== action.payload
        );
        state.updatingSectionId = null;
      })
      .addCase(deleteHomepageSection.rejected, (state) => {
        state.updatingSectionId = null;
      })

      // Enable section
      .addCase(enableHomepageSection.pending, (state, action) => {
        state.updatingSectionId = action.meta.arg;
      })
      .addCase(enableHomepageSection.fulfilled, (state, action) => {
        state.sections = state.sections.map((section) =>
          section.id === action.payload.id ? action.payload : section
        );
        state.updatingSectionId = null;
      })
      .addCase(enableHomepageSection.rejected, (state) => {
        state.updatingSectionId = null;
      })

      // Disable section
      .addCase(disableHomepageSection.pending, (state, action) => {
        state.updatingSectionId = action.meta.arg;
      })
      .addCase(disableHomepageSection.fulfilled, (state, action) => {
        state.sections = state.sections.map((section) =>
          section.id === action.payload.id ? action.payload : section
        );
        state.updatingSectionId = null;
      })
      .addCase(disableHomepageSection.rejected, (state) => {
        state.updatingSectionId = null;
      })

      // Optimistic Reorder with automatic rollback on failure
      .addCase(reorderHomepageSections.pending, (state, action) => {
        state.reordering = true;
        state.previousSections = state.sections;

        const orderedIds = action.meta.arg;
        const map = new Map(state.sections.map((s) => [s.id, s]));
        state.sections = orderedIds
          .map((id, idx) => {
            const found = map.get(id);
            return found ? { ...found, displayOrder: idx + 1 } : null;
          })
          .filter((s): s is HomepageSection => s !== null);
      })
      .addCase(reorderHomepageSections.fulfilled, (state, action) => {
        state.reordering = false;
        state.previousSections = null;
        state.sections = action.payload;
      })
      .addCase(reorderHomepageSections.rejected, (state, action) => {
        state.reordering = false;
        if (state.previousSections) {
          state.sections = state.previousSections;
          state.previousSections = null;
        }
        state.error = (action.payload as string) || "Failed to reorder sections";
      });
  },
});

export const { clearHomepageAdminError } = homepageAdminSlice.actions;
export default homepageAdminSlice.reducer;