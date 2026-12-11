"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LandingButton from "./LandingButton";
import LandingContainer from "./LandingContainer";
import LandingIcon from "./LandingIcon";
import LandingMobileMenu from "./LandingMobileMenu";
import LandingNavLinks from "./LandingNavLinks";
import { cn } from "@/lib/utils";
import { PHONE_DISPLAY, PHONE_HREF } from "./data";

// linkPrefix: "" on the landing page; "/" on other pages so "Free quote"
// goes back to the landing page's quote form.
export default function LandingHeader({ linkPrefix = "" }) {
  // Same scroll effect as the old site header: solid white at the top, frosted
  // glass (blur + translucent grey + shadow) once the page is scrolled past 50px.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-20.75 backdrop-blur-md transition-all duration-500 ease-out lp-sm:h-[102px]",
        scrolled ? "bg-gray-100/80 shadow-lg" : "bg-white shadow-none"
      )}
    >
      <LandingContainer className="flex h-full items-center justify-between">
        <Link href="/" aria-label="PolishedPro home">
          <Image
            // Transparent logo (same as the old header) so the frosted header shows behind it;
            // /landing/logo.png has a solid white background.
            src="/images/logo.png"
            alt="PolishedPro Cleaners"
            width={947}
            height={691}
            priority
            className="h-[65px] w-[88px] object-contain lp-sm:h-20 lp-sm:w-28"
          />
        </Link>
        <LandingNavLinks />
        <nav aria-label="Main navigation" className="flex items-center gap-2 lp-sm:gap-3">
          <LandingButton
            asChild
            tone="outline"
            className="hidden min-h-9.5 gap-1.75 px-2.75 py-2.25 text-[12px] max-lp-xs:p-2.25 lp-sm:min-h-[44px] lp-sm:gap-3.25 lp-sm:px-4.75 lp-sm:py-2.75 lp-sm:text-[15px] lp-sm:inline-flex"
          >
            <a href={PHONE_HREF}>
              <LandingIcon name="phone" className="size-3.75 lp-sm:size-4.75" />
              <span className="max-lp-xs:text-[11px]">{PHONE_DISPLAY}</span>
            </a>
          </LandingButton>
          <LandingButton
            asChild
            className="hidden min-h-9.5 px-[14px] py-2.25 text-[12px] max-lp-xs:px-2.75 lp-sm:min-h-[44px] lp-sm:px-5.75 lp-sm:py-3 lp-sm:text-[14px] lp-sm:inline-flex"
          >
            <a href={`${linkPrefix}#quote`}>Free quote</a>
          </LandingButton>
          <LandingMobileMenu linkPrefix={linkPrefix} />
        </nav>
      </LandingContainer>
    </header>
  );
}
