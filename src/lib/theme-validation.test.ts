import { describe, expect, it } from "vitest";
import { defaultTheme } from "@/data/default-theme";
import { parseTheme } from "./theme-validation";

describe("parseTheme", () => {
  it("accepts a valid theme", () => {
    expect(parseTheme(JSON.stringify(defaultTheme))).toEqual(defaultTheme);
  });

  it.each([
    ["broken JSON", "{"],
    ["a missing section", JSON.stringify({ ...defaultTheme, hero: undefined })],
    [
      "an invalid color",
      JSON.stringify({
        ...defaultTheme,
        general: { ...defaultTheme.general, primaryColor: "green" },
      }),
    ],
    [
      "an unknown section",
      JSON.stringify({ ...defaultTheme, sectionOrder: ["hero", "blog"] }),
    ],
  ])("rejects %s", (_, json) => {
    expect(parseTheme(json)).toBeNull();
  });
});
