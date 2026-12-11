"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import LandingContainer from "./LandingContainer";
import { useLanding } from "./LandingProvider";
import {
  ADDRESS_MAPS_URL,
  EMAIL,
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICE_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRIVACY_POLICY_URL,
  SOCIAL_LINKS,
} from "./data";

const columnClass = "flex flex-col items-start gap-[11px] lp-sm:gap-3.25";
const columnHeadingClass =
  "mb-[5px] font-lp-sans text-[15px] leading-[1.35] font-[750] text-lp-ink lp-sm:text-[16px]";
const columnLinkClass =
  "text-left text-[14px] text-lp-muted hover:text-lp-blue hover:underline hover:underline-offset-[3px] lp-sm:text-[15px]";
const legalButtonClass =
  "text-[11px] text-[#4b9ac0] underline underline-offset-[3px] lp-sm:text-[12px] lp-md:text-[13px]";

function ContactItem({ label, first, children }) {
  return (
    <>
      <strong
        className={cn(
          "text-[13px] font-[650] text-lp-ink lp-sm:row-start-2 lp-sm:mt-0 lp-sm:text-[14px]",
          first ? "mt-0" : "mt-2.25 lp-md:mt-3"
        )}
      >
        {label}
      </strong>
      {children}
    </>
  );
}

const contactLinkClass =
  "text-[14px] leading-normal [overflow-wrap:anywhere] text-lp-muted hover:text-lp-blue hover:underline hover:underline-offset-[3px] lp-sm:row-start-3";

// linkPrefix: "" on the landing page (same-page anchors); "/" on other pages so
// section links like "#quote" go back to the landing page.
export default function LandingFooter({ linkPrefix = "" }) {
  const { openDialog } = useLanding();

  return (
    <footer className="pt-7.25 text-lp-ink lp-sm:pt-8">
      <LandingContainer>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 pb-8 lp-sm:grid-cols-[1.3fr_1fr_1fr] lp-sm:gap-10 lp-sm:pb-13.75 lp-md:grid-cols-[1.5fr_1fr_1fr_1.2fr] lp-lg:gap-19">
          <div className="col-span-full lp-sm:col-span-1">
            <Link href="/" aria-label="PolishedPro home">
              <Image
                src="/landing/logo.png"
                alt="PolishedPro Cleaners"
                width={250}
                height={175}
                className="-mt-3.5 -ml-1.25 h-17.5 w-25 object-contain object-left lp-sm:h-18.5 lp-sm:w-26.25"
              />
            </Link>
            <p className="mt-2.75 mb-4.25 max-w-77.5 text-[14px] leading-normal text-lp-muted lp-sm:mt-3.5 lp-sm:max-w-72.5 lp-sm:text-[15px]">
              A women-owned commercial and residential cleaning company serving
              businesses and homes across South Florida.
            </p>
            <div className="flex gap-1.75">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#e0e8ed] px-3.25 py-1.75 text-[12px] font-semibold hover:border-lp-green hover:bg-lp-mint lp-sm:px-2.75 lp-sm:py-1.5"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className={columnClass}>
            <h3 className={columnHeadingClass}>Services</h3>
            {FOOTER_SERVICE_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className={columnLinkClass}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className={columnClass}>
            <h3 className={columnHeadingClass}>Company</h3>
            {FOOTER_COMPANY_LINKS.map((link) => (
              <a key={link.href} href={`${linkPrefix}${link.href}`} className={columnLinkClass}>
                {link.label}
              </a>
            ))}
            <button type="button" onClick={() => openDialog("faq")} className={columnLinkClass}>
              FAQ
            </button>
          </div>

          <div className="col-span-full flex flex-col items-start gap-0.75 lp-sm:grid lp-sm:grid-cols-3 lp-sm:gap-x-7.5 lp-sm:gap-y-0.5 lp-md:col-span-1 lp-md:flex lp-md:gap-0.5">
            <h3 className={cn(columnHeadingClass, "mb-2.25 lp-sm:col-span-full lp-sm:mb-1.25")}>
              Get in touch
            </h3>
            <ContactItem label="Call or text" first>
              <a href={PHONE_HREF} className={contactLinkClass}>
                {PHONE_DISPLAY}
              </a>
            </ContactItem>
            <ContactItem label="Email">
              <a href={`mailto:${EMAIL}`} className={contactLinkClass}>
                {EMAIL}
              </a>
            </ContactItem>
            <ContactItem label="Location">
              <a
                href={ADDRESS_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLinkClass}
              >
                4301 S Flamingo Rd, Suite 106
                <br />
                Davie, FL 33330
              </a>
            </ContactItem>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3.5 border-t border-[#e4ebf0] pt-5.75 pb-7.25 text-[11px] lp-sm:flex-row lp-sm:gap-5 lp-sm:pt-6.25 lp-sm:pb-8.75 lp-sm:text-[12px] lp-md:text-[13px]">
          <p className="text-lp-muted">
            © {new Date().getFullYear()} PolishedPro Cleaners. All rights reserved.
          </p>
          <div className="flex gap-5 lp-sm:gap-6">
            <a
              href={PRIVACY_POLICY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={legalButtonClass}
            >
              Privacy policy
            </a>
            <Link href="/terms-of-service" className={legalButtonClass}>
              Terms of service
            </Link>
          </div>
        </div>
      </LandingContainer>
    </footer>
  );
}
