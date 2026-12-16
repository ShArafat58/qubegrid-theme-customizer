"use client";

import dynamic from "next/dynamic";

const ThemeEditor = dynamic(
  () =>
    import("@/components/editor/ThemeEditor").then(
      ({ ThemeEditor }) => ThemeEditor,
    ),
  {
    ssr: false,
    loading: () => (
      <p className="grid h-dvh place-items-center text-sm text-muted">
        Opening your theme
      </p>
    ),
  },
);

export default function Home() {
  return <ThemeEditor />;
}
