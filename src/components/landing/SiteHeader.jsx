import { cn } from "@/lib/utils";
import { landingFontVariables } from "./fonts";
import LandingHeader from "./LandingHeader";

/**
 * The landing page header for every other page (used by the root layout via
 * <SiteChrome>). Supplies the landing fonts/base text styles and points
 * "Free quote" back to the landing page's form ("/#quote").
 */
export default function SiteHeader() {
  return (
    <div
      className={cn(
        landingFontVariables,
        "sticky top-0 z-50 font-lp-sans text-[16px] leading-normal text-lp-ink antialiased"
      )}
    >
      <LandingHeader linkPrefix="/" />
    </div>
  );
}
