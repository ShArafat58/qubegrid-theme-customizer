import type { Theme } from "@/types/theme";

export const defaultTheme: Theme = {
  general: {
    storeName: "Aranya",
    primaryColor: "#1f3d36",
    secondaryColor: "#f3e9dc",
    font: "dm-sans",
  },
  header: {
    logoUrl: "",
    navItems: [
      { id: "nav-home", label: "Home", url: "#hero" },
      { id: "nav-shop", label: "Shop", url: "#featuredProducts" },
      { id: "nav-contact", label: "Contact", url: "#footer" },
    ],
    showAnnouncement: true,
    announcementText: "Free delivery in Dhaka on orders over ৳2,000",
  },
  hero: {
    enabled: true,
    heading: "Clothes made for slow days",
    subheading: "Soft cotton and easy shapes, cut and sewn in Dhaka.",
    backgroundImageUrl: "/images/hero/clothing-rack.jpg",
    buttonText: "Discover more",
    buttonUrl: "#featuredProducts",
  },
  featuredProducts: {
    enabled: true,
    heading: "This week's favourites",
    productCount: 4,
    productIds: [
      "ivory-linen-tee",
      "sky-band-collar-shirt",
      "everyday-tote",
      "amber-wool-sweater",
      "slate-henley",
      "leather-sandals",
    ],
  },
  footer: {
    description:
      "A small clothing studio in Dhaka, making everyday pieces in small batches.",
    socialLinks: [
      {
        id: "social-facebook",
        label: "Facebook",
        url: "https://facebook.com",
      },
      {
        id: "social-instagram",
        label: "Instagram",
        url: "https://instagram.com",
      },
    ],
    copyright: "© 2026 Aranya. All rights reserved.",
  },
  sectionOrder: ["hero", "featuredProducts"],
};
