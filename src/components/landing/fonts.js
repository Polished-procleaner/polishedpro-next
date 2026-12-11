import localFont from "next/font/local";

// Self-hosted fonts from the reference design (SIL Open Font License, see ./fonts).
const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "400 750",
  style: "normal",
  display: "swap",
  variable: "--font-lp-dm-sans",
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "500 800",
  style: "normal",
  display: "swap",
  variable: "--font-lp-manrope",
});

export const landingFontVariables = `${dmSans.variable} ${manrope.variable}`;
