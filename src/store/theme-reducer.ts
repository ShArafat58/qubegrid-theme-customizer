import type {
  ReorderableSection,
  Theme,
  ThemeSection,
  ThemeSettings,
} from "@/types/theme";

type UpdateSectionAction = {
  [Section in ThemeSection]: {
    type: "updateSection";
    section: Section;
    values: Partial<ThemeSettings[Section]>;
  };
}[ThemeSection];

export type ThemeAction =
  | UpdateSectionAction
  | { type: "reorderSections"; sectionOrder: ReorderableSection[] }
  | { type: "replaceTheme"; theme: Theme };

export function themeReducer(theme: Theme, action: ThemeAction): Theme {
  switch (action.type) {
    case "updateSection":
      return {
        ...theme,
        [action.section]: { ...theme[action.section], ...action.values },
      };
    case "reorderSections":
      return { ...theme, sectionOrder: action.sectionOrder };
    case "replaceTheme":
      return action.theme;
  }
}
