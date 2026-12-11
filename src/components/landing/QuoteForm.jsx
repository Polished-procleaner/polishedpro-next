"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/facebookPixel";
import { cn } from "@/lib/utils";
import LandingButton from "./LandingButton";
import LandingIcon from "./LandingIcon";
import { useLanding } from "./LandingProvider";
import { LEAD_WEBHOOK_URL, PHONE_DISPLAY, PHONE_HREF, QUOTE_SERVICES } from "./data";

const fieldClass = "mb-[18px] min-w-0 lp-sm:mb-4 lp-md:mb-5";
const labelClass =
  "mb-1.5 block text-[14px] font-[650] text-lp-ink lp-sm:text-[13px] lp-md:text-[14px]";
const controlClass =
  "h-12 w-full min-w-0 rounded-[10px] border border-lp-line bg-white px-3.25 py-2.5 text-[16px] text-lp-ink shadow-none transition-[border-color] duration-200 outline-none hover:border-[#97b7c9] placeholder:text-[#9aa4af] focus-visible:border-lp-line focus-visible:ring-0 md:text-[16px] lp-sm:h-11 lp-md:h-12";
const selectClass = cn(controlClass, "cursor-pointer appearance-none pr-8.75 lp-sm:text-[15px] md:text-[15px]");
// Wrapper that draws the chevron on the right of a native select.
const selectWrapClass =
  "relative after:pointer-events-none after:absolute after:top-4.75 after:right-3.75 after:size-1.5 after:rotate-45 after:border-r-[1.5px] after:border-b-[1.5px] after:border-[#71818b] after:content-['']";
// Two fields side by side once the form column is wide enough (desktop, lp-lg and up).
const pairClass = "grid grid-cols-1 gap-x-4 lp-lg:grid-cols-2";
// Phone and ZIP are short, so they share a row at every size, in equal columns.
const contactPairClass = "grid grid-cols-2 gap-x-3 lp-lg:gap-x-4";

// Red asterisk after a required field's label. Hidden from screen readers,
// which already announce "required" from the input's required attribute.
function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-[#d14343]">
      *
    </span>
  );
}

export default function QuoteForm() {
  const router = useRouter();
  const { service, setService, zip, setZip, openDialog } = useLanding();
  const [fields, setFields] = useState({ name: "", email: "", phone: "" });
  const [frequency, setFrequency] = useState("");
  const [smsConsent, setSmsConsent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasError, setHasError] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  // Phone accepts digits only, at most 10. Formatting typed or pasted in
  // ("(954) 555-1234") is stripped, and a US "+1" country code from autofill is dropped.
  const updatePhone = (event) => {
    let digits = event.target.value.replace(/\D/g, "");
    if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
    setFields((prev) => ({ ...prev, phone: digits.slice(0, 10) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setHasError(false);
    setIsSubmitting(true);

    const date = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Same payload shape as the home page form (HomeForm.jsx), plus the ZIP code.
    const payload = {
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      zip: zip.trim(),
      service,
      frequency,
      smsConsent: smsConsent || "no",
      date,
    };

    try {
      const response = await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      trackEvent("lead", {
        content_name: "Contact Form",
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
      });
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "page_view",
        page_path: "/gracias",
        page_title: "Thank You - Form Submitted",
      });
      router.push("/thanks");
    } catch {
      setIsSubmitting(false);
      setHasError(true);
    }
  };

  return (
    <form
      id="quote"
      aria-labelledby="quote-heading"
      onSubmit={handleSubmit}
      className="animate-in fade-in fill-mode-both duration-700 slide-in-from-right-12 delay-300 w-full max-w-110 scroll-mt-8 justify-self-center rounded-5.5 border border-[#dbe2e8] bg-white px-6 py-6.5 text-lp-ink shadow-[0_18px_45px_#0b22322b] max-lp-xs:px-5 lp-sm:max-w-none lp-sm:justify-self-stretch lp-sm:rounded-3xl lp-sm:px-5.5 lp-sm:py-6.25 lp-md:p-6.75 lp-lg:px-8 lp-lg:pt-7.5 lp-lg:pb-6.75"
    >
      <h2
        id="quote-heading"
        className="font-lp-display text-[26px] leading-[1.15] font-extrabold tracking-[-0.8px] lp-sm:text-[24px] lp-md:text-[27px]"
      >
        Get your free quote
      </h2>
      <p className="mt-1.75 mb-5.5 text-[14px] text-lp-muted lp-sm:mb-5.25 lp-sm:text-[13px] lp-md:text-[15px]">
        Takes about a minute. No obligation.
      </p>

      <div className={pairClass}>
        <div className={fieldClass}>
          <label htmlFor="full-name" className={labelClass}>
            Full name
            <RequiredMark />
          </label>
          <Input
            id="full-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={fields.name}
            onChange={update}
            className={controlClass}
          />
        </div>

        <div className={fieldClass}>
          <label htmlFor="email" className={labelClass}>
            Email
            <RequiredMark />
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            value={fields.email}
            onChange={update}
            className={controlClass}
          />
        </div>
      </div>

      <div className={contactPairClass}>
        <div className={fieldClass}>
          <label htmlFor="phone" className={labelClass}>
            Phone
            <RequiredMark />
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            required
            value={fields.phone}
            onChange={updatePhone}
            className={controlClass}
          />
        </div>
        <div className={fieldClass}>
          <label htmlFor="zip" className={labelClass}>
            ZIP code
            <RequiredMark />
          </label>
          <Input
            id="zip"
            name="zip"
            placeholder="33330"
            inputMode="numeric"
            autoComplete="postal-code"
            pattern="[0-9]{5}"
            title="Enter a five-digit ZIP code"
            maxLength={5}
            required
            value={zip}
            onChange={(event) => setZip(event.target.value)}
            className={controlClass}
          />
        </div>
      </div>

      <div className={pairClass}>
        <div className={fieldClass}>
          <label htmlFor="service" className={labelClass}>
            Service Needed
            <RequiredMark />
          </label>
          <div className={selectWrapClass}>
            <select
              id="service"
              name="service"
              required
              value={service}
              onChange={(event) => setService(event.target.value)}
              className={cn(selectClass, !service && "text-[#9aa4af]")}
            >
              <option value="" disabled>
                Select a service
              </option>
              {QUOTE_SERVICES.map((option) => (
                <option key={option} className="text-lp-ink">
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={fieldClass}>
          <label htmlFor="frequency" className={labelClass}>
            One-time or recurring?
            <RequiredMark />
          </label>
          <div className={selectWrapClass}>
            <select
              id="frequency"
              name="frequency"
              required
              value={frequency}
              onChange={(event) => setFrequency(event.target.value)}
              className={cn(selectClass, !frequency && "text-[#9aa4af]")}
            >
              <option value="" disabled>
                Select one
              </option>
              <option value="one-time" className="text-lp-ink">
                One-Time Service
              </option>
              <option value="recurring" className="text-lp-ink">
                Recurring Service
              </option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-[10px] border border-lp-line bg-[#f6f9fb] p-4">
        <p className="text-[12px] leading-relaxed text-lp-muted">
          Do you agree to receive text messages from <strong>PolishedPro Cleaners</strong> sent
          from <strong>18882626068</strong>? Message frequency varies and may include{" "}
          <strong>appointment confirmations, reminders, and customer support</strong>. Message and
          data rates may apply. Reply <strong>STOP</strong> or <strong>CANCEL</strong> at any time
          to unsubscribe. For assistance reply <strong>HELP</strong> or contact support at{" "}
          <strong>18882626068</strong>.
        </p>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="smsConsent"
            checked={smsConsent === "yes_all"}
            onChange={(event) => setSmsConsent(event.target.checked ? "yes_all" : "")}
            className="mt-0.5 size-4 shrink-0 accent-lp-blue"
          />
          <span className="text-[12px] leading-relaxed text-lp-ink">
            I agree to receive text messages from <strong>PolishedPro Cleaners</strong> sent from{" "}
            <strong>18882626068</strong>.
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="smsConsentNo"
            checked={smsConsent === "no"}
            onChange={(event) => setSmsConsent(event.target.checked ? "no" : "")}
            className="mt-0.5 size-4 shrink-0 accent-lp-blue"
          />
          <span className="text-[12px] leading-relaxed text-lp-ink">
            No, I do not agree to receive text messages from PolishedPro Cleaners.
          </span>
        </label>
      </div>

      <LandingButton
        type="submit"
        disabled={isSubmitting}
        className="mt-1.25 min-h-13 w-full text-[15px] lp-sm:min-h-14 lp-sm:text-[16px]"
      >
        {isSubmitting ? "Sending…" : "Get my free quote"}
        {isSubmitting ? (
          <Loader2 className="size-5.5 animate-spin" aria-hidden="true" />
        ) : (
          <LandingIcon name="sparkle" />
        )}
      </LandingButton>

      <p className="mt-4 text-center text-[11px] text-lp-muted lp-sm:mt-4.5 lp-md:text-[12px]">
        We never share your details.{" "}
        <button
          type="button"
          onClick={() => openDialog("privacy")}
          className="text-lp-blue underline underline-offset-[3px]"
        >
          Privacy policy
        </button>
      </p>

      <div role="status" aria-live="polite">
        {hasError && (
          <p className="mt-4 rounded-lg bg-[#fdecea] p-3 text-[14px] text-[#9b3c25]">
            Something went wrong sending your request. Please try again or call{" "}
            <a href={PHONE_HREF} className="font-[750] underline">
              {PHONE_DISPLAY}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
