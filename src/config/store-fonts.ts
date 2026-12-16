import {
  Cormorant_Garamond,
  DM_Sans,
  Lora,
  Montserrat,
  Outfit,
  Playfair_Display,
  Space_Grotesk,
} from "next/font/google";
import type { StoreFontId } from "@/types/theme";

const playfairDisplay = Playfair_Display({ subsets: ["latin"] });
const dmSans = DM_Sans({ subsets: ["latin"], preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], preload: false });
const montserrat = Montserrat({ subsets: ["latin"], preload: false });
const outfit = Outfit({ subsets: ["latin"], preload: false });
const lora = Lora({ subsets: ["latin"], preload: false });
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  preload: false,
});

export const storeFonts: Record<
  StoreFontId,
  { label: string; family: string }
> = {
  "playfair-display": {
    label: "Playfair Display",
    family: playfairDisplay.style.fontFamily,
  },
  "dm-sans": { label: "DM Sans", family: dmSans.style.fontFamily },
  "space-grotesk": {
    label: "Space Grotesk",
    family: spaceGrotesk.style.fontFamily,
  },
  montserrat: { label: "Montserrat", family: montserrat.style.fontFamily },
  outfit: { label: "Outfit", family: outfit.style.fontFamily },
  lora: { label: "Lora", family: lora.style.fontFamily },
  "cormorant-garamond": {
    label: "Cormorant Garamond",
    family: cormorantGaramond.style.fontFamily,
  },
};
