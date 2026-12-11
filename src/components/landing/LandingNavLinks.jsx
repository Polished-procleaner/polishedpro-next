"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_LINKS } from "./data";
import { handleSectionLinkClick } from "./scrollToSection";

const linkClass = "text-[14px] font-[650] text-lp-ink transition-colors hover:text-lp-blue";

// "About Us"-style dropdown, same behaviour as the existing site header.
function NavDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`${linkClass} flex items-center gap-1`}
      >
        {item.label}
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="absolute top-full left-0 z-50 mt-3 w-48 rounded-2xl border border-lp-line bg-white py-2 shadow-[0_18px_45px_#0b22322b]">
          {item.dropdown.map((sub) => (
            <li key={sub.href}>
              <Link
                href={sub.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.75 text-[14px] text-lp-ink transition-colors hover:bg-lp-pale hover:text-lp-blue"
              >
                {sub.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

// Desktop navigation links (hidden below the lp-lg breakpoint; the mobile menu takes over).
export default function LandingNavLinks() {
  return (
    <ul className="hidden items-center gap-6 lp-lg:flex">
      {NAV_LINKS.map((link) =>
        link.dropdown ? (
          <NavDropdown key={link.label} item={link} />
        ) : (
          <li key={link.label}>
            <Link
              href={link.href}
              onClick={(event) => handleSectionLinkClick(event, link.href)}
              className={linkClass}
            >
              {link.label}
            </Link>
          </li>
        )
      )}
    </ul>
  );
}
