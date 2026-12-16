import type { Theme } from "@/types/theme";

export const defaultTheme: Theme = {
  general: {
    storeName: "Aranya",
    primaryColor: "#1f3d36",
    secondaryColor: "#f3e9dc",
    font: "playfair-display",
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
    productCount: 3,
    productIds: [
      "ivory-linen-tee",
      "sky-band-collar-shirt",
      "amber-wool-sweater",
    ],
  },
  footer: {
    description:
      "A small clothing studio in Dhaka, making everyday pieces in small batches.",
    address: "Level 2, 14 Lake Road, Dhanmondi, Dhaka 1205",
    phone: "+880 1700 000000",
    email: "hello@aranya.example",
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
      {
        id: "social-youtube",
        label: "YouTube",
        url: "https://youtube.com",
      },
    ],
    copyright: "© 2026 Aranya. All rights reserved.",
  },
  sectionOrder: ["hero", "featuredProducts"],
};
