import { useEffect, useState } from "react";
import type { PreviewMode } from "@/config/preview-modes";

const PHONE_SCREEN = "(max-width: 767px)";

const getDefaultMode = (isPhone: boolean): PreviewMode =>
  isPhone ? "mobile" : "desktop";

export function usePreviewMode() {
  const [previewMode, setPreviewMode] = useState(() =>
    getDefaultMode(window.matchMedia(PHONE_SCREEN).matches),
  );

  useEffect(() => {
    const phoneScreen = window.matchMedia(PHONE_SCREEN);
    const handleChange = () =>
      setPreviewMode(getDefaultMode(phoneScreen.matches));

    phoneScreen.addEventListener("change", handleChange);
    return () => phoneScreen.removeEventListener("change", handleChange);
  }, []);

  return [previewMode, setPreviewMode] as const;
}
