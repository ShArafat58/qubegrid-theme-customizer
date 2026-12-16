import { Pencil } from "lucide-react";
import type { ReactNode } from "react";
import { editorTabs } from "@/config/editor-tabs";
import type { ThemeSection } from "@/types/theme";

interface EditableSectionProps {
  section: ThemeSection;
  isActive: boolean;
  onSelect: (section: ThemeSection) => void;
  className?: string;
  children: ReactNode;
}

export function EditableSection({
  section,
  isActive,
  onSelect,
  className = "relative",
  children,
}: EditableSectionProps) {
  const label = editorTabs.find(({ id }) => id === section)?.label;

  return (
    <div
      id={section}
      onClick={() => onSelect(section)}
      className={`group/section cursor-pointer ${className}`}
    >
      {children}
      <div
        className={`pointer-events-none absolute inset-0 z-10 border-2 border-accent transition-opacity group-hover/section:opacity-100 ${isActive ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        className="absolute top-0 left-0 z-20 flex cursor-pointer items-center gap-1.5 rounded-br-lg bg-accent px-3 py-1.5 font-sans text-xs font-medium text-cream opacity-0 transition-opacity group-hover/section:opacity-100 focus-visible:opacity-100"
      >
        <Pencil size={12} aria-hidden />
        Edit {label?.toLowerCase()}
      </button>
    </div>
  );
}
