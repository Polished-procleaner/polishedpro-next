"use client";

import { cn } from "@/lib/utils";
import { landingFontVariables } from "./fonts";
import LandingFooter from "./LandingFooter";
import { LandingProvider } from "./LandingProvider";

/**
 * The landing page footer for every other page (used by the root layout via
 * <SiteChrome>). Supplies the landing fonts/base text styles and its own
 * provider so the FAQ / privacy / terms dialogs work, and points section
 * links back to the landing page ("/#quote", "/#reviews", ...).
 */
export default function SiteFooter() {
  return (
    <div
      className={cn(
        landingFontVariables,
        "bg-white font-lp-sans text-[16px] leading-normal text-lp-ink antialiased"
      )}
    >
      <LandingProvider>
        <LandingFooter linkPrefix="/" />
      </LandingProvider>
    </div>
  );
}
