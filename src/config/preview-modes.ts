import { Monitor, Smartphone, Tablet, type LucideIcon } from "lucide-react";

export type PreviewMode = "desktop" | "tablet" | "mobile";

export const previewModes: Record<
  PreviewMode,
  { label: string; maxWidth: string; layoutWidth: number; icon: LucideIcon }
> = {
  desktop: {
    label: "Desktop",
    maxWidth: "100%",
    layoutWidth: 1024,
    icon: Monitor,
  },
  tablet: {
    label: "Tablet",
    maxWidth: "768px",
    layoutWidth: 768,
    icon: Tablet,
  },
  mobile: {
    label: "Mobile",
    maxWidth: "390px",
    layoutWidth: 390,
    icon: Smartphone,
  },
};
