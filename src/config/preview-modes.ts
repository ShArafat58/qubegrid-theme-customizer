import { Monitor, Smartphone, Tablet, type LucideIcon } from "lucide-react";

export type PreviewMode = "desktop" | "tablet" | "mobile";

export const previewModes: Record<
  PreviewMode,
  { label: string; width: string; icon: LucideIcon }
> = {
  desktop: { label: "Desktop", width: "100%", icon: Monitor },
  tablet: { label: "Tablet", width: "768px", icon: Tablet },
  mobile: { label: "Mobile", width: "390px", icon: Smartphone },
};
