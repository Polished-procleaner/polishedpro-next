"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import ServiceAreaMap from "./ServiceAreaMap";
import { geocodeArea } from "./geocode";
import LandingButton from "./LandingButton";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import LandingContainer, { Eyebrow, SectionHeading, SectionLead } from "./LandingContainer";
import LandingIcon from "./LandingIcon";
import { useLanding } from "./LandingProvider";
import { ADDRESS_MAPS_URL, PHONE_DISPLAY } from "./data";

function AreaCheckForm({ onLocate }) {
  const { setZip, setRequestedArea } = useLanding();
  const inputRef = useRef(null);
  const lookupRef = useRef(null);
  const [value, setValue] = useState("");
  const [checkedArea, setCheckedArea] = useState("");
  // idle | loading | found | not_found | error
  const [lookupStatus, setLookupStatus] = useState("idle");

  useEffect(() => () => lookupRef.current?.abort(), []);

  const locate = async (area) => {
    lookupRef.current?.abort();
    const controller = new AbortController();
    lookupRef.current = controller;
    setLookupStatus("loading");
    try {
      const result = await geocodeArea(area, { signal: controller.signal });
      if (controller.signal.aborted) return;
      onLocate(result);
      setLookupStatus("found");
    } catch (error) {
      if (controller.signal.aborted) return;
      setLookupStatus(error?.code === "not_found" ? "not_found" : "error");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const input = inputRef.current;
    const area = value.trim();

    if (!area) {
      input.setCustomValidity("Enter your city or a five-digit ZIP code.");
      input.reportValidity();
      return;
    }
    if (/^\d+$/.test(area) && !/^\d{5}$/.test(area)) {
      input.setCustomValidity("Enter a five-digit ZIP code.");
      input.reportValidity();
      return;
    }
    input.setCustomValidity("");
    setRequestedArea(area);
    if (/^\d{5}$/.test(area)) setZip(area);
    setCheckedArea(area);
    locate(area);
  };

  const isZip = /^\d{5}$/.test(checkedArea);

  return (
    <RevealItem
      as="form"
      effect="fade-up"
      delay={0.7}
      id="area-form"
      onSubmit={handleSubmit}
      className="absolute top-4.5 right-4.5 left-4.5 z-1 w-auto max-w-[calc(100%-36px)] rounded-4.75 bg-white p-6 text-lp-ink shadow-[0_16px_28px_#293c3b3b] max-lp-xs:p-5 lp-sm:top-7 lp-sm:right-auto lp-sm:left-7.25 lp-sm:z-auto lp-sm:w-82.5 lp-sm:max-w-[calc(100%-58px)] lp-sm:rounded-[23px] lp-md:w-95 lp-md:p-7.25"
    >
      <h3 className="font-lp-display text-[20px] leading-[1.35] font-extrabold tracking-[-0.6px] lp-md:text-[22px]">
        Do we clean in your area?
      </h3>
      <p className="mt-1.5 mb-4.25 text-[13px] text-lp-muted lp-sm:mt-1.75 lp-sm:text-[14px] lp-md:text-[15px]">
        Enter your City or ZIP code to check in seconds.
      </p>
      <label htmlFor="area-input" className="mb-1.5 block text-[13px] font-medium lp-sm:text-[14px]">
        City / ZIP code
      </label>
      <div className="flex gap-2.5">
        <Input
          ref={inputRef}
          id="area-input"
          name="area"
          placeholder="e.g. 33330"
          autoComplete="postal-code"
          required
          maxLength={80}
          value={value}
          onChange={(event) => {
            event.target.setCustomValidity("");
            setValue(event.target.value);
          }}
          className="h-11.25 rounded-full border-lp-line bg-white px-3.25 py-2.5 text-[16px] text-lp-ink shadow-none transition-[border-color] duration-200 hover:border-[#97b7c9] placeholder:text-[#9aa4af] focus-visible:border-lp-line focus-visible:ring-0 md:text-[16px] lp-sm:h-11.75"
        />
        <LandingButton
          type="submit"
          className="min-h-11.25 px-5.25 py-3 text-[13px] lp-sm:min-h-11.75 lp-sm:text-[15px]"
        >
          Check
        </LandingButton>
      </div>

      <div role="status" aria-live="polite">
        {checkedArea && lookupStatus === "loading" && (
          <p className="mt-3.5 rounded-lg bg-[#eef5f9] p-2.5 text-[12px] text-[#537184] lp-sm:text-[14px]">
            Finding {checkedArea} on the map…
          </p>
        )}
        {checkedArea && lookupStatus === "not_found" && (
          <p className="mt-3.5 rounded-lg bg-[#fdf1ec] p-2.5 text-[12px] text-[#9a3f1c] lp-sm:text-[14px]">
            {isZip
              ? `We couldn’t find ZIP code ${checkedArea}. Please check it and try again.`
              : `We couldn’t find “${checkedArea}” in the US. Try a five-digit ZIP code.`}
          </p>
        )}
        {checkedArea && (lookupStatus === "found" || lookupStatus === "error") && (
          <p className="mt-3.5 rounded-lg bg-[#e8f8ee] p-2.5 text-[12px] text-[#236446] lp-sm:text-[14px]">
            We’d love to check availability in {checkedArea}.{" "}
            <a href="#quote" className="font-[750] underline">
              Ask about your address
            </a>{" "}
            or call {PHONE_DISPLAY}.
          </p>
        )}
      </div>

      <div className="mt-4.25 flex items-start gap-2 border-t border-[#e5ecf1] pt-3.75 lp-sm:mt-5.25 lp-sm:pt-4.25">
        <LandingIcon name="pin" className="mt-0.75 size-4.5 text-lp-blue" />
        <p className="text-[12px] leading-normal text-lp-muted lp-sm:text-[14px]">
          HQ · 4301 S Flamingo Rd, Suite 106, Davie, FL 33330 ·{" "}
          <a
            href={ADDRESS_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lp-blue underline underline-offset-2"
          >
            Directions
          </a>
        </p>
      </div>
    </RevealItem>
  );
}

export default function ServiceAreaSection() {
  const [location, setLocation] = useState(null);

  return (
    <RevealGroup
      as="section"
      id="service-area"
      aria-labelledby="area-heading"
      className="pt-12.25 pb-6.25 lp-sm:pt-10 lp-sm:pb-10 lp-md:pt-18"
    >
      <LandingContainer>
        <Reveal effect="slide-left">
          <Eyebrow>Service area</Eyebrow>
          <SectionHeading id="area-heading" className="mb-3.25">
            Where we clean
          </SectionHeading>
          <SectionLead>
            We travel from our home base to businesses and homes across the
            region, and we’re
            <br className="hidden lp-md:inline" /> always happy to check if
            you’re a little further out.
          </SectionLead>
        </Reveal>

        <RevealItem effect="wipe" duration={1.2} delay={0.15} className="relative mt-6.25 h-152.5 overflow-hidden rounded-5.5 bg-[#e6f1df] lp-sm:mt-9.5 lp-sm:h-125 lp-sm:rounded-6.75 lp-md:h-130">
          {/* z-0 keeps Leaflet's internal z-indexes below the form and legend. */}
          <ServiceAreaMap
            location={location}
            overlaySelector="#area-form"
            className="absolute inset-0 z-0"
          />
          <AreaCheckForm onLocate={setLocation} />

          <div className="absolute bottom-4.5 left-1/2 flex -translate-x-1/2 gap-3 rounded-full bg-white px-3 py-2.25 text-[9px] whitespace-nowrap text-[#537184] shadow-[0_3px_14px_#527b9226] lp-sm:right-3.75 lp-sm:bottom-5.25 lp-sm:left-auto lp-sm:translate-x-0 lp-sm:py-2.5 lp-sm:text-[10px] lp-md:right-5.5 lp-md:gap-4.25 lp-md:px-4 lp-md:text-[12px]">
            <span className="flex items-center gap-1.5 lp-sm:gap-2">
              <i className="block size-1.75 rounded-full bg-lp-green lp-sm:size-2.25" />
              Headquarters
            </span>
            <span className="flex items-center gap-1.5 lp-sm:gap-2">
              <i className="block h-1.75 w-3.75 rounded-full border border-[#7be7b2] bg-[#c5f2da] lp-sm:h-2.25 lp-sm:w-4.75" />
              Areas we serve, and nearby
            </span>
          </div>
        </RevealItem>
      </LandingContainer>
    </RevealGroup>
  );
}
