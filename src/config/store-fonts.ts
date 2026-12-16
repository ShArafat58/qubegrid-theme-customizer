import {
  DM_Sans,
  Hind_Siliguri,
  Playfair_Display,
  Space_Grotesk,
} from "next/font/google";
import type { StoreFontId } from "@/types/theme";

const dmSans = DM_Sans({ subsets: ["latin"] });
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  preload: false,
});
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], preload: false });
const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
  preload: false,
});

export const storeFonts: Record<
  StoreFontId,
  { label: string; family: string }
> = {
  "dm-sans": { label: "DM Sans", family: dmSans.style.fontFamily },
  "playfair-display": {
    label: "Playfair Display",
    family: playfairDisplay.style.fontFamily,
  },
  "space-grotesk": {
    label: "Space Grotesk",
    family: spaceGrotesk.style.fontFamily,
  },
  "hind-siliguri": {
    label: "Hind Siliguri (বাংলা)",
    family: hindSiliguri.style.fontFamily,
  },
};
