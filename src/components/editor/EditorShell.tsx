import { useState } from "react";
import { PreviewFrame } from "@/components/preview/PreviewFrame";
import type { PreviewMode } from "@/config/preview-modes";
import type { ThemeSection } from "@/types/theme";
import { EditorToolbar } from "./EditorToolbar";
import { SettingsPanel } from "./SettingsPanel";

export function EditorShell() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>(() =>
    window.innerWidth < 768 ? "mobile" : "desktop",
  );
  const [activeSection, setActiveSection] = useState<ThemeSection>("general");

  const openSection = (section: ThemeSection) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex h-dvh flex-col">
      <EditorToolbar
        previewMode={previewMode}
        onPreviewModeChange={setPreviewMode}
      />
      <div className="flex min-h-0 flex-1 flex-col-reverse md:flex-row">
        <SettingsPanel
          activeSection={activeSection}
          onSectionChange={openSection}
        />
        <PreviewFrame
          mode={previewMode}
          activeSection={activeSection}
          onSectionSelect={setActiveSection}
        />
      </div>
    </div>
  );
}
