export type FontPreset = "inter" | "satoshi";

export const THEME_CONFIG = {
  colorMode: "dark" as const,
  accentColor: "#7C6CFF",
  fontPreset: "inter" as FontPreset
};

// Change only this value later to switch global UI font.
export const ACTIVE_FONT_PRESET: FontPreset = THEME_CONFIG.fontPreset;
