import { editorFields } from "@/config/editor-fields";
import { useTheme, useThemeDispatch } from "@/store/theme-context";
import type { ThemeSection } from "@/types/theme";
import { FormRenderer } from "./FormRenderer";

export function SectionForm<Section extends ThemeSection>({
  section,
}: {
  section: Section;
}) {
  const theme = useTheme();
  const dispatch = useThemeDispatch();

  return (
    <FormRenderer
      fields={editorFields[section]}
      values={theme[section]}
      onChange={(values) =>
        dispatch({ type: "updateSection", section, values })
      }
    />
  );
}
