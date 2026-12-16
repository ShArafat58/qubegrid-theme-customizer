import { CloudAlert } from "lucide-react";
import { useAutosave } from "@/hooks/useAutosave";

export function SaveIndicator() {
  const { hasFailed } = useAutosave();
  if (!hasFailed) return null;

  return (
    <p role="alert" className="flex items-center gap-1.5 text-xs text-danger">
      <CloudAlert size={16} aria-hidden />
      <span className="max-sm:sr-only">Not saved. Try a smaller image.</span>
    </p>
  );
}
