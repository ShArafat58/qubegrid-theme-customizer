import { CloudAlert, CloudCheck, CloudUpload } from "lucide-react";
import { useAutosave, type SaveStatus } from "@/hooks/useAutosave";

const statusContent = {
  saving: { icon: CloudUpload, label: "Saving", style: "text-muted" },
  saved: { icon: CloudCheck, label: "Saved", style: "text-muted" },
  failed: {
    icon: CloudAlert,
    label: "Not saved. Try a smaller image.",
    style: "text-danger",
  },
} satisfies Record<SaveStatus, object>;

export function SaveIndicator() {
  const { icon: Icon, label, style } = statusContent[useAutosave()];

  return (
    <p className={`flex items-center gap-1.5 text-xs ${style}`}>
      <Icon size={16} aria-hidden />
      <span className="max-sm:sr-only">{label}</span>
    </p>
  );
}
