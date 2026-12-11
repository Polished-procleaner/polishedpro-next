"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, PRIVACY_POLICY_URL } from "./data";
import { landingFontVariables } from "./fonts";

const linkClass = "text-lp-blue underline";
const h3Class =
  "mt-5 mb-2 font-lp-display text-[18px] leading-[1.35] font-extrabold tracking-[-0.5px] text-lp-ink";

const DIALOG_COPY = {
  privacy: {
    title: "Your privacy matters",
    body: (
      <>
        <p>
          When you request a quote, the details you enter are sent to the
          PolishedPro team so we can contact you about your request. We never
          share your details.
        </p>
        <p>
          For full details on how we collect and use information, read our{" "}
          <a className={linkClass} href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>
          .
        </p>
        <p>
          Questions? Contact <a className={linkClass} href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  terms: {
    title: "Website & quote information",
    body: (
      <>
        <p>
          Quote requests are free and do not create a booking. Availability,
          service scope and pricing must be confirmed directly with PolishedPro
          before any appointment.
        </p>
        <p>
          The service-area illustration is approximate. Contact the team to
          confirm coverage for your address.
        </p>
      </>
    ),
  },
  faq: {
    title: "A few helpful answers",
    body: (
      <>
        <h3 className={h3Class}>How do I get a quote?</h3>
        <p>
          Complete the short form and our team will get back to you. You can
          also call <a className={linkClass} href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
        </p>
        <h3 className={h3Class}>Do you clean homes as well?</h3>
        <p>
          Yes. Choose a standard home clean, deep clean, move-in or move-out
          clean, or Airbnb cleaning in the quote form.
        </p>
        <h3 className={h3Class}>Can you clean after business hours?</h3>
        <p>
          Evening and weekend cleaning are available. Tell us your preferred
          schedule when requesting a quote.
        </p>
        <h3 className={h3Class}>Do you serve my area?</h3>
        <p>
          Our home base is in Davie, Florida. Share your city or ZIP code so
          the team can confirm availability.
        </p>
      </>
    ),
  },
};

export default function InfoDialog({ dialogKey, onOpenChange }) {
  // Keep the last content mounted while the close animation runs.
  const [shownKey, setShownKey] = useState(dialogKey);
  useEffect(() => {
    if (dialogKey) setShownKey(dialogKey);
  }, [dialogKey]);

  const copy = DIALOG_COPY[shownKey];

  return (
    <Dialog open={Boolean(dialogKey)} onOpenChange={onOpenChange}>
      {copy && (
        <DialogContent
          showCloseButton={false}
          aria-describedby={undefined}
          overlayClassName="bg-[#12304480] backdrop-blur-[4px]"
          className={cn(
            landingFontVariables,
            "block w-[calc(100%-40px)] max-w-[560px] gap-0 rounded-3xl border-[#dce8ee] bg-white p-6 font-lp-sans text-lp-ink shadow-[0_20px_100px_#0d2b4b40] sm:max-w-[560px] lp-sm:p-7.5",
            "max-h-[calc(100dvh-40px)] overflow-y-auto",
            "[&_p]:mb-3.75 [&_p]:text-[14px] [&_p]:leading-[1.7] [&_p]:text-lp-muted lp-sm:[&_p]:text-[16px]"
          )}
        >
          <div className="mb-5 flex items-center justify-between gap-6.25">
            <DialogTitle className="font-lp-display text-[23px] leading-[1.15] font-extrabold tracking-[-0.7px] lp-sm:text-[27px]">
              {copy.title}
            </DialogTitle>
            <DialogClose
              className="grid size-9.5 flex-none place-items-center rounded-full bg-lp-pale text-[27px] leading-none"
              aria-label="Close dialog"
            >
              ×
            </DialogClose>
          </div>
          <div>{copy.body}</div>
        </DialogContent>
      )}
    </Dialog>
  );
}
