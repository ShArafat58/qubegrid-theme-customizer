const DARK_TEXT = "#1b1b1a";
const LIGHT_TEXT = "#ffffff";

function getLuminance(hex: string) {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function getContrastRatio(first: string, second: string) {
  const [darker, lighter] = [getLuminance(first), getLuminance(second)].sort(
    (a, b) => a - b,
  );
  return (lighter + 0.05) / (darker + 0.05);
}

export function getReadableTextColor(background: string) {
  return getContrastRatio(background, LIGHT_TEXT) >=
    getContrastRatio(background, DARK_TEXT)
    ? LIGHT_TEXT
    : DARK_TEXT;
}
