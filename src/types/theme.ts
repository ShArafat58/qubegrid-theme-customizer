export const STORE_FONT_IDS = [
  "dm-sans",
  "playfair-display",
  "space-grotesk",
  "montserrat",
  "outfit",
  "lora",
  "cormorant-garamond",
] as const;

export type StoreFontId = (typeof STORE_FONT_IDS)[number];

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: StoreFontId;
}

export interface HeaderSettings {
  logoUrl: string;
  navItems: LinkItem[];
  showAnnouncement: boolean;
  announcementText: string;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productCount: number;
  productIds: string[];
}

export interface FooterSettings {
  description: string;
  address: string;
  phone: string;
  email: string;
  socialLinks: LinkItem[];
  copyright: string;
}

export interface ThemeSettings {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
}

export type ThemeSection = keyof ThemeSettings;

export type ReorderableSection = Extract<
  ThemeSection,
  "hero" | "featuredProducts"
>;

export interface Theme extends ThemeSettings {
  sectionOrder: ReorderableSection[];
}
