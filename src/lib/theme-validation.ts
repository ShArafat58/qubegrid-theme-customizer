import { defaultTheme } from "@/data/default-theme";
import { STORE_FONT_IDS, type Theme } from "@/types/theme";

export const HEX_COLOR = /^#[0-9a-f]{6}$/i;

function matchesShape(value: unknown, template: unknown): boolean {
  if (Array.isArray(template)) {
    return (
      Array.isArray(value) &&
      value.every((item) => matchesShape(item, template[0]))
    );
  }
  if (typeof template === "object" && template !== null) {
    return (
      typeof value === "object" &&
      value !== null &&
      Object.entries(template).every(([key, child]) =>
        matchesShape(value[key as keyof typeof value], child),
      )
    );
  }
  return typeof value === typeof template;
}

function isTheme(value: unknown): value is Theme {
  if (!matchesShape(value, defaultTheme)) return false;
  const { general, sectionOrder } = value as Theme;

  return (
    HEX_COLOR.test(general.primaryColor) &&
    HEX_COLOR.test(general.secondaryColor) &&
    STORE_FONT_IDS.includes(general.font) &&
    sectionOrder.toSorted().join() ===
      defaultTheme.sectionOrder.toSorted().join()
  );
}

export function parseTheme(json: string): Theme | null {
  try {
    const value: unknown = JSON.parse(json);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}
