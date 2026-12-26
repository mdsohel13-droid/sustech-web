import localFont from "next/font/local";

export const cabinet = localFont({
  src: [{ path: "../public/fonts/CabinetGrotesk-Variable.woff2", weight: "300 800" }],
  variable: "--font-cabinet",
  display: "swap",
  // Cabinet Grotesk is the display/heading face — it renders the hero <h1>, which
  // is typically the LCP element. Preload it so the heading paints in the brand
  // font with the least possible swap (reduces LCP + swap-CLS on the headline).
  preload: true,
  adjustFontFallback: false,
});

// Switzer is the body font (--font-sans) — preloaded so body copy doesn't flash
// in the system fallback.
export const switzer = localFont({
  src: [{ path: "../public/fonts/Switzer-Variable.woff2", weight: "300 700" }],
  variable: "--font-switzer",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
});

// JetBrains Mono is used only for eyebrows/labels — low visual impact if it
// loads async. Keep preload: false to avoid a low-priority resource hint.
export const jetbrains = localFont({
  src: [{ path: "../public/fonts/JetBrainsMono-Variable.woff2", weight: "400 700" }],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});
