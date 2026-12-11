"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MenuIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import LandingButton from "./LandingButton";
import LandingIcon from "./LandingIcon";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF } from "./data";
import { handleSectionLinkClick } from "./scrollToSection";

// Slide-out navigation for screens narrower than the lp-lg breakpoint.
export default function LandingMobileMenu({ linkPrefix = "" }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="flex size-9.5 shrink-0 items-center justify-center rounded-full border border-[#a7b5c2] text-lp-ink transition-colors hover:bg-[#edf7fb] lp-sm:size-[44px] lp-lg:hidden"
        >
          <MenuIcon className="size-4.5 lp-sm:size-5" />
        </button>
      </SheetTrigger>
      <SheetContent className="bg-white px-6 pt-14 font-lp-sans text-lp-ink">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) =>
              link.dropdown ? (
                <li key={link.label} className="border-b border-lp-line">
                  <button
                    type="button"
                    aria-expanded={expanded === link.label}
                    onClick={() => setExpanded((v) => (v === link.label ? null : link.label))}
                    className="flex w-full items-center justify-between py-3.5 text-left text-[16px] font-[650] transition-colors hover:text-lp-blue"
                  >
                    {link.label}
                    <ChevronDown
                      className={`size-4.5 transition-transform duration-200 ${expanded === link.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {expanded === link.label && (
                    <ul className="pb-2 pl-4">
                      {link.dropdown.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block py-2.5 text-[15px] text-lp-muted transition-colors hover:text-lp-blue"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={link.label} className="border-b border-lp-line">
                  <Link
                    href={link.href}
                    onClick={(event) => {
                      // Wait for the sheet to close and release its scroll lock.
                      handleSectionLinkClick(event, link.href, { delay: 350 });
                      setOpen(false);
                    }}
                    className="block py-3.5 text-[16px] font-[650] transition-colors hover:text-lp-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>
        {/* Phones only: below lp-sm, Phone and Free quote move here from the header. */}
        <div className="mt-4 flex flex-col gap-3 lp-sm:hidden">
          <LandingButton asChild tone="outline" className="w-full">
            <a href={PHONE_HREF} onClick={() => setOpen(false)}>
              <LandingIcon name="phone" className="size-4.75" />
              {PHONE_DISPLAY}
            </a>
          </LandingButton>
          <LandingButton asChild className="w-full">
            <a href={`${linkPrefix}#quote`} onClick={() => setOpen(false)}>
              Free quote
            </a>
          </LandingButton>
        </div>
      </SheetContent>
    </Sheet>
  );
}
