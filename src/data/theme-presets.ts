import type { GeneralSettings } from "@/types/theme";

interface ThemePreset {
  name: string;
  values: Pick<GeneralSettings, "primaryColor" | "secondaryColor" | "font">;
}

export const themePresets: ThemePreset[] = [
  {
    name: "Linen",
    values: {
      primaryColor: "#1f3d36",
      secondaryColor: "#f3e9dc",
      font: "playfair-display",
    },
  },
  {
    name: "Optic",
    values: {
      primaryColor: "#1e3a8a",
      secondaryColor: "#e6eefb",
      font: "space-grotesk",
    },
  },
  {
    name: "Heirloom",
    values: {
      primaryColor: "#6b2737",
      secondaryColor: "#f7ebe6",
      font: "playfair-display",
    },
  },
  {
    name: "Street",
    values: {
      primaryColor: "#111111",
      secondaryColor: "#ffd84d",
      font: "space-grotesk",
    },
  },
];
