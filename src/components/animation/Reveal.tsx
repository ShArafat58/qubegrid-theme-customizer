import type { CSSProperties, ReactNode } from "react";

const VISIBLE_RATIO = 0.15;

function observeVisibility(element: HTMLElement | null) {
  if (!element) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= VISIBLE_RATIO) {
        element.dataset.visible = "true";
      } else if (!entry.isIntersecting) {
        delete element.dataset.visible;
      }
    },
    { threshold: [0, VISIBLE_RATIO] },
  );
  observer.observe(element);
  return () => observer.disconnect();
}

export function replayReveals(container: HTMLElement) {
  const elements = [
    ...container.querySelectorAll<HTMLElement>("[data-visible]"),
  ];
  elements.forEach((element) => delete element.dataset.visible);
  container.getBoundingClientRect();
  elements.forEach((element) => (element.dataset.visible = "true"));
}

interface RevealProps {
  as?: "div" | "li";
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({
  as: Element = "div",
  delay = 0,
  className = "",
  children,
}: RevealProps) {
  return (
    <Element
      ref={observeVisibility}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={`reveal ${className}`}
    >
      {children}
    </Element>
  );
}
