import { Menu, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useTheme } from "@/store/theme-context";
import { StoreMobileMenu } from "./StoreMobileMenu";

export function StoreHeader() {
  const { general, header } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMenuOpen(false);
      }}
      className="bg-white"
    >
      {header.showAnnouncement && (
        <p className="bg-store-primary px-4 py-2 text-center text-xs text-store-on-primary lining-nums">
          {header.announcementText}
        </p>
      )}
      <div className="flex items-center justify-between gap-6 border-b border-black/10 px-5 py-4 @2xl:px-10">
        {header.logoUrl ? (
          <Image
            src={header.logoUrl}
            alt={general.storeName}
            width={160}
            height={32}
            unoptimized
            className="h-8 w-auto max-w-40 object-contain"
          />
        ) : (
          <span className="truncate text-xl font-semibold tracking-tight">
            {general.storeName}
          </span>
        )}
        <nav aria-label="Store menu" className="hidden gap-8 text-sm @2xl:flex">
          {header.navItems.map(({ id, label, url }) => (
            <a
              key={id}
              href={url}
              className="underline-offset-8 hover:text-store-primary hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <ShoppingBag size={20} aria-hidden />
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
            className="cursor-pointer @2xl:hidden"
          >
            <Menu size={20} aria-hidden />
          </button>
        </div>
      </div>
      <StoreMobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </header>
  );
}
