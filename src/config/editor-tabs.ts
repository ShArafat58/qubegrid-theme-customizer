import {
  Image as ImageIcon,
  PanelBottom,
  PanelTop,
  ShoppingBag,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import type { ThemeSection } from "@/types/theme";

interface EditorTab {
  id: ThemeSection;
  label: string;
  description: string;
  icon: LucideIcon;
}

export const editorTabs: EditorTab[] = [
  {
    id: "general",
    label: "General",
    description: "Set the store name, brand colors, and font.",
    icon: SlidersHorizontal,
  },
  {
    id: "header",
    label: "Header",
    description: "Change the logo, menu, and announcement bar.",
    icon: PanelTop,
  },
  {
    id: "hero",
    label: "Hero section",
    description: "Edit the first thing shoppers see.",
    icon: ImageIcon,
  },
  {
    id: "featuredProducts",
    label: "Featured products",
    description: "Choose which products to highlight.",
    icon: ShoppingBag,
  },
  {
    id: "footer",
    label: "Footer",
    description: "Update the description, contact details, and social links.",
    icon: PanelBottom,
  },
];
