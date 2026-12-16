import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/animation/Reveal";
import { useTheme } from "@/store/theme-context";
import { SocialIcon } from "../SocialIcon";

export function StoreFooter() {
  const { general, header, footer } = useTheme();

  const contactDetails = [
    { icon: MapPin, text: footer.address },
    { icon: Phone, text: footer.phone },
    { icon: Mail, text: footer.email },
  ].filter(({ text }) => text);

  return (
    <footer className="overflow-hidden bg-store-secondary px-5 pt-14 pb-8 text-store-on-secondary @2xl:px-10 @2xl:pt-20">
      <div className="grid gap-10 @2xl:grid-cols-[2fr_1fr_1.5fr]">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-store-primary">
            {general.storeName}
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-pretty">
            {footer.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm text-store-primary">
            {footer.socialLinks.map(({ id, label, url }) => (
              <li key={id}>
                <a
                  href={url}
                  className="flex items-center gap-2 rounded-full border border-current/25 px-3 py-2 transition-colors hover:bg-store-primary hover:text-store-on-primary"
                >
                  <SocialIcon url={url} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <h3 className="font-semibold text-store-primary">Menu</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {header.navItems.map(({ id, label, url }) => (
              <li key={id}>
                <a href={url} className="underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={240}>
          <h3 className="font-semibold text-store-primary">Visit us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {contactDetails.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-3 lining-nums">
                <Icon size={18} aria-hidden className="shrink-0" />
                <span className="min-w-0 wrap-anywhere">{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <p className="mt-14 border-t border-current/15 pt-6 text-xs lining-nums">
        {footer.copyright}
      </p>
    </footer>
  );
}
