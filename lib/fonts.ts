import { Bricolage_Grotesque, Ubuntu_Mono, Instrument_Serif, Manrope, Tiny5 } from "next/font/google";

export const displayFont = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const ubuntuMonoFont = Ubuntu_Mono({
  variable: "--font-ubuntu-mono", weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const tiny5 = Tiny5({
  variable: "--font-tiny5",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// Backward-compatibility aliases for older imports.
export const geistSans = displayFont;
export const fraunces = displayFont;
export const playfairDisplay = displayFont;
export const manrope = displayFont;
export const ubuntuMono = ubuntuMonoFont;
export const geistMono = ubuntuMonoFont;
export const jetbrainsMono = ubuntuMonoFont;
