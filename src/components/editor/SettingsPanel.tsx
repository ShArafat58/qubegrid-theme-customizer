import { Tabs } from "radix-ui";
import { editorTabs } from "@/config/editor-tabs";
import type { ThemeSection } from "@/types/theme";
import { ContrastWarning } from "./ContrastWarning";
import { SectionForm } from "./SectionForm";
import { SectionOrder } from "./SectionOrder";
import { ThemePresets } from "./ThemePresets";

interface SettingsPanelProps {
  activeSection: ThemeSection;
  onSectionChange: (section: ThemeSection) => void;
}

export function SettingsPanel({
  activeSection,
  onSectionChange,
}: SettingsPanelProps) {
  return (
    <Tabs.Root
      asChild
      value={activeSection}
      onValueChange={(value) => onSectionChange(value as ThemeSection)}
      orientation="vertical"
      className="flex min-h-0 flex-1 flex-col border-line bg-surface max-md:border-t md:w-88 md:flex-none md:flex-row md:border-r lg:w-104"
    >
      <aside aria-label="Theme settings">
        <Tabs.List
          aria-label="Store sections"
          className="flex shrink-0 gap-1 border-line p-2 max-md:overflow-x-auto max-md:border-b md:w-22 md:flex-col md:border-r lg:w-24"
        >
          {editorTabs.map(({ id, label, icon: Icon }) => (
            <Tabs.Trigger
              key={id}
              value={id}
              className="flex cursor-pointer max-md:min-w-20 flex-col items-center gap-1.5 rounded-xl px-1 py-3 text-xs leading-tight font-medium text-muted transition-colors hover:bg-cream hover:text-ink focus-visible:-outline-offset-2 data-[state=active]:bg-accent-soft data-[state=active]:text-accent"
            >
              <Icon size={20} aria-hidden />
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {editorTabs.map(({ id, label, description }) => (
          <Tabs.Content
            key={id}
            value={id}
            className="min-h-0 flex-1 overflow-y-auto p-4 lg:p-5"
          >
            <div className="rise-in space-y-6">
              <div>
                <h2 className="text-lg font-semibold">{label}</h2>
                <p className="mt-1 text-sm text-muted">{description}</p>
              </div>
              {id === "general" && <ThemePresets />}
              <SectionForm section={id} />
              {id === "general" && (
                <>
                  <ContrastWarning />
                  <SectionOrder />
                </>
              )}
            </div>
          </Tabs.Content>
        ))}
      </aside>
    </Tabs.Root>
  );
}
