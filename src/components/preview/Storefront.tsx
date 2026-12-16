import type { ComponentType } from "react";
import { getThemeStyles } from "@/lib/theme-styles";
import { useTheme } from "@/store/theme-context";
import type { ReorderableSection, ThemeSection } from "@/types/theme";
import { EditableSection } from "./EditableSection";
import { FeaturedProductsSection } from "./sections/FeaturedProductsSection";
import { HeroSection } from "./sections/HeroSection";
import { StoreFooter } from "./sections/StoreFooter";
import { StoreHeader } from "./sections/StoreHeader";

const sectionComponents: Record<ReorderableSection, ComponentType> = {
  hero: HeroSection,
  featuredProducts: FeaturedProductsSection,
};

export interface StorefrontProps {
  activeSection: ThemeSection;
  onSectionSelect: (section: ThemeSection) => void;
}

export function Storefront({
  activeSection,
  onSectionSelect,
}: StorefrontProps) {
  const theme = useTheme();

  const getEditableProps = (section: ThemeSection) => ({
    section,
    isActive: section === activeSection,
    onSelect: onSectionSelect,
  });

  return (
    <div
      style={getThemeStyles(theme.general)}
      className="flex min-h-full flex-col text-ink"
    >
      <EditableSection
        {...getEditableProps("header")}
        className="sticky top-0 z-30"
      >
        <StoreHeader />
      </EditableSection>
      <div className="flex-1">
        {theme.sectionOrder
          .filter((section) => theme[section].enabled)
          .map((section) => {
            const Section = sectionComponents[section];
            return (
              <EditableSection
                key={section}
                {...getEditableProps(section)}
                className="relative scroll-mt-24"
              >
                <Section />
              </EditableSection>
            );
          })}
      </div>
      <EditableSection {...getEditableProps("footer")}>
        <StoreFooter />
      </EditableSection>
    </div>
  );
}
