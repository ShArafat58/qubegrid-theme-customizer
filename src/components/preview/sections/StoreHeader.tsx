import { Menu, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/store/theme-context";

export function StoreHeader() {
  const { general, header } = useTheme();

  const navLinks = header.navItems.map(({ id, label, url }) => (
    <a
      key={id}
      href={url}
      className="underline-offset-8 hover:text-store-primary hover:underline"
    >
      {label}
    </a>
  ));

  return (
    <header className="sticky top-0 z-10 bg-white">
      {header.showAnnouncement && (
        <p className="bg-store-primary px-4 py-2 text-center text-xs text-store-on-primary">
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
        <nav
          aria-label="Store menu"
          className="hidden gap-8 text-sm @2xl:flex"
        >
          {navLinks}
        </nav>
        <div className="flex items-center gap-4">
          <ShoppingBag size={20} aria-hidden />
          <details className="relative @2xl:hidden">
            <summary
              aria-label="Open menu"
              className="cursor-pointer list-none"
            >
              <Menu size={20} aria-hidden />
            </summary>
            <nav
              aria-label="Store mobile menu"
              className="rise-in absolute right-0 mt-3 flex w-44 flex-col gap-4 rounded-xl border border-black/10 bg-white p-4 text-sm shadow-lg"
            >
              {navLinks}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
