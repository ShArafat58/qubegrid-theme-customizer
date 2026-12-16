import { ChevronDown } from "lucide-react";
import { Tabs } from "radix-ui";
import { IconButton } from "@/components/ui/IconButton";
import { editorTabs } from "@/config/editor-tabs";
import type { ThemeSection } from "@/types/theme";
import { ContrastWarning } from "./ContrastWarning";
import { SectionForm } from "./SectionForm";
import { SectionOrder } from "./SectionOrder";
import { ThemePresets } from "./ThemePresets";

interface SettingsPanelProps {
  activeSection: ThemeSection;
  isSheetOpen: boolean;
  onSectionChange: (section: ThemeSection) => void;
  onSheetOpenChange: (isOpen: boolean) => void;
}

export function SettingsPanel({
  activeSection,
  isSheetOpen,
  onSectionChange,
  onSheetOpenChange,
}: SettingsPanelProps) {
  return (
    <Tabs.Root
      asChild
      value={activeSection}
      onValueChange={(value) => onSectionChange(value as ThemeSection)}
      orientation="vertical"
      className="flex min-h-0 shrink-0 flex-col-reverse border-line bg-surface max-md:border-t md:w-88 md:flex-row md:border-r lg:w-104"
    >
      <aside aria-label="Theme settings">
        <Tabs.List
          aria-label="Store sections"
          className="grid shrink-0 grid-cols-5 gap-1 border-line p-1.5 max-md:pb-[max(0.375rem,env(safe-area-inset-bottom))] md:flex md:w-22 md:flex-col md:border-r md:p-2 lg:w-24"
        >
          {editorTabs.map(({ id, label, icon: Icon }) => (
            <Tabs.Trigger
              key={id}
              value={id}
              onClick={() => onSheetOpenChange(true)}
              className="flex cursor-pointer flex-col items-center gap-1 rounded-xl px-1 py-2 text-[0.6875rem] leading-tight font-medium text-muted transition-colors hover:bg-cream hover:text-ink focus-visible:-outline-offset-2 data-[state=active]:bg-accent-soft data-[state=active]:text-accent md:gap-1.5 md:py-3 md:text-xs"
            >
              <Icon size={20} aria-hidden />
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <div
          className={`min-h-0 min-w-0 overflow-hidden transition-all duration-300 ease-out md:flex-1 ${isSheetOpen ? "max-md:h-[52dvh] max-md:border-b max-md:border-line" : "max-md:invisible max-md:h-0"}`}
        >
          {editorTabs.map(({ id, label, description }) => (
            <Tabs.Content
              key={id}
              value={id}
              className="h-full overflow-y-auto p-4 lg:p-5"
            >
              <div className="rise-in space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">{label}</h2>
                    <p className="mt-1 text-sm text-muted">{description}</p>
                  </div>
                  <div className="md:hidden">
                    <IconButton
                      icon={ChevronDown}
                      label="Close settings"
                      onClick={() => onSheetOpenChange(false)}
                    />
                  </div>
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
        </div>
      </aside>
    </Tabs.Root>
  );
}
