import type { Theme } from "@/types/theme";
import { parseTheme } from "./theme-validation";

const STORAGE_KEY = "qubegrid-theme";

export function loadTheme(): Theme | null {
  try {
    return parseTheme(localStorage.getItem(STORAGE_KEY) ?? "");
  } catch {
    return null;
  }
}

export function saveTheme(theme: Theme): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    return true;
  } catch {
    return false;
  }
}

export function downloadTheme(theme: Theme) {
  const file = new Blob([JSON.stringify(theme, null, 2)], {
    type: "application/json",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "theme.json";
  link.click();
  URL.revokeObjectURL(link.href);
}
