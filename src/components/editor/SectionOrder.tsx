import { SortableList } from "@/components/ui/SortableList";
import { editorTabs } from "@/config/editor-tabs";
import { useTheme, useThemeActions } from "@/store/theme-context";

export function SectionOrder() {
  const { sectionOrder } = useTheme();
  const { edit } = useThemeActions();

  const sections = sectionOrder.map((id) => ({
    id,
    label: editorTabs.find((tab) => tab.id === id)?.label ?? id,
  }));

  return (
    <section aria-labelledby="section-order-title">
      <h3 id="section-order-title" className="field-label">
        Section order
      </h3>
      <SortableList
        items={sections}
        onReorder={(items) =>
          edit({
            type: "reorderSections",
            sectionOrder: items.map(({ id }) => id),
          })
        }
        renderItem={({ label }) => (
          <span className="text-sm font-medium">{label}</span>
        )}
      />
    </section>
  );
}
