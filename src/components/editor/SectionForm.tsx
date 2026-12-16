import { editorFields } from "@/config/editor-fields";
import { useTheme, useThemeActions } from "@/store/theme-context";
import type { ThemeSection } from "@/types/theme";
import { FormRenderer } from "./FormRenderer";

export function SectionForm<Section extends ThemeSection>({
  section,
}: {
  section: Section;
}) {
  const theme = useTheme();
  const { edit } = useThemeActions();

  return (
    <FormRenderer
      fields={editorFields[section]}
      values={theme[section]}
      onChange={(values) => edit({ type: "updateSection", section, values })}
    />
  );
}
