import type { CSSProperties } from "react";
import { storeFonts } from "@/config/store-fonts";
import type { GeneralSettings } from "@/types/theme";
import { getReadableTextColor } from "./contrast";

type ThemeStyles = CSSProperties & Record<`--store-${string}`, string>;

export function getThemeStyles({
  primaryColor,
  secondaryColor,
  font,
}: GeneralSettings): ThemeStyles {
  return {
    "--store-primary": primaryColor,
    "--store-on-primary": getReadableTextColor(primaryColor),
    "--store-secondary": secondaryColor,
    "--store-on-secondary": getReadableTextColor(secondaryColor),
    fontFamily: storeFonts[font].family,
  };
}
