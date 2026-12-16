import { useEffect, useState } from "react";
import { saveTheme } from "@/lib/theme-storage";
import { useTheme } from "@/store/theme-context";

const SAVE_DELAY_MS = 400;

export function useAutosave() {
  const theme = useTheme();
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => setHasFailed(!saveTheme(theme)),
      SAVE_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [theme]);

  return { hasFailed };
}
