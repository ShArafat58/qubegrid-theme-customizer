import { useState } from "react";
import { replayReveals } from "@/components/animation/Reveal";
import { PREVIEW_ID, PreviewFrame } from "@/components/preview/PreviewFrame";
import { usePreviewMode } from "@/hooks/usePreviewMode";
import type { ThemeSection } from "@/types/theme";
import { EditorToolbar } from "./EditorToolbar";
import { SettingsPanel } from "./SettingsPanel";

export function EditorShell() {
  const [previewMode, setPreviewMode] = usePreviewMode();
  const [activeSection, setActiveSection] = useState<ThemeSection>("general");
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const openSection = (section: ThemeSection) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  const returnToStart = () => {
    setActiveSection("general");
    setIsSheetOpen(false);

    const preview = document.getElementById(PREVIEW_ID);
    if (!preview) return;
    preview.scrollTo({ top: 0, behavior: "smooth" });
    replayReveals(preview);
  };

  return (
    <div className="flex h-dvh flex-col">
      <EditorToolbar
        previewMode={previewMode}
        onPreviewModeChange={setPreviewMode}
        onHomeClick={returnToStart}
      />
      <div className="flex min-h-0 flex-1 flex-col-reverse md:flex-row">
        <SettingsPanel
          activeSection={activeSection}
          isSheetOpen={isSheetOpen}
          onSectionChange={openSection}
          onSheetOpenChange={setIsSheetOpen}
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
