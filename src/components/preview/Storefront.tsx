"use client";

import type { ComponentType } from "react";
import { getThemeStyles } from "@/lib/theme-styles";
import { useTheme } from "@/store/theme-context";
import type { ReorderableSection } from "@/types/theme";
import { FeaturedProductsSection } from "./sections/FeaturedProductsSection";
import { HeroSection } from "./sections/HeroSection";
import { StoreFooter } from "./sections/StoreFooter";
import { StoreHeader } from "./sections/StoreHeader";

const sectionComponents: Record<ReorderableSection, ComponentType> = {
  hero: HeroSection,
  featuredProducts: FeaturedProductsSection,
};

export function Storefront() {
  const theme = useTheme();

  return (
    <div
      style={getThemeStyles(theme.general)}
      className="flex min-h-full flex-col text-ink"
    >
      <StoreHeader />
      <div className="flex-1">
        {theme.sectionOrder
          .filter((section) => theme[section].enabled)
          .map((section) => {
            const Section = sectionComponents[section];
            return <Section key={section} />;
          })}
      </div>
      <StoreFooter />
    </div>
  );
}
