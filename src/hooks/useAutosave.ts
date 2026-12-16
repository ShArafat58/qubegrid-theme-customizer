import { useEffect, useState } from "react";
import { saveTheme } from "@/lib/theme-storage";
import { useTheme } from "@/store/theme-context";

const SAVE_DELAY_MS = 400;

export type SaveStatus = "saving" | "saved" | "failed";

export function useAutosave(): SaveStatus {
  const theme = useTheme();
  const [lastSave, setLastSave] = useState({ theme, succeeded: true });

  useEffect(() => {
    const timer = setTimeout(
      () => setLastSave({ theme, succeeded: saveTheme(theme) }),
      SAVE_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [theme]);

  if (lastSave.theme !== theme) return "saving";
  return lastSave.succeeded ? "saved" : "failed";
}
