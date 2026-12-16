import { Menu, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useTheme } from "@/store/theme-context";

export function StoreHeader() {
  const { general, header } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const MenuIcon = isMenuOpen ? X : Menu;

  return (
    <header className="bg-white">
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
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="cursor-pointer @2xl:hidden"
          >
            <MenuIcon size={20} aria-hidden />
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <nav
          aria-label="Store mobile menu"
          className="expand-down border-b border-black/10 px-5 @2xl:hidden"
        >
          {header.navItems.map(({ id, label, url }) => (
            <a
              key={id}
              href={url}
              onClick={() => setIsMenuOpen(false)}
              className="block border-t border-black/10 py-3.5 first:border-t-0 hover:text-store-primary"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
