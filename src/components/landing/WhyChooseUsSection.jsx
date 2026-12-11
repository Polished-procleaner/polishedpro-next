import LandingButton from "./LandingButton";
import LandingContainer, { Eyebrow, SectionHeading, SectionLead } from "./LandingContainer";
import LandingIcon from "./LandingIcon";
import { BENEFITS, PHONE_DISPLAY, PHONE_HREF } from "./data";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const cardBase =
  "flex flex-col items-center rounded-[20px] border text-center lp-sm:rounded-5.25 lp-md:rounded-6.75";

export const actionButtonClass =
  "min-h-[46px] px-4.25 py-3 text-[13px] lp-sm:min-h-[52px] lp-sm:px-6.25 lp-sm:py-3.25 lp-sm:text-[16px]";

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="pt-14.5 pb-5.75 lp-sm:pt-17.5 lp-sm:pb-16.5 lp-md:pt-22.75"
    >
      <LandingContainer>
        <Reveal effect="fade-up" className="text-center">
          <Eyebrow>Why choose us</Eyebrow>
          <SectionHeading
            id="why-heading"
            className="mb-3.25 text-[32px] lp-sm:text-[35px] lp-md:text-[42px]"
          >
            Why businesses choose
            <br />
            PolishedPro
          </SectionHeading>
          <SectionLead className="mx-auto mt-4 mb-5.75 max-w-212.5 text-[14px] lp-sm:mt-3.75 lp-sm:mb-6 lp-sm:text-[16px] lp-md:text-[17px]">
            A women-owned company founded by a mother and daughter who believe
            clean should
            <br className="hidden lp-md:inline" /> also mean properly sanitized.
          </SectionLead>
          <div className="flex flex-wrap justify-center gap-2.5 lp-sm:gap-3.25">
            <LandingButton asChild className={actionButtonClass}>
              <a href="#quote">Get a free quote</a>
            </LandingButton>
            <LandingButton asChild tone="outline" className={actionButtonClass}>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </LandingButton>
          </div>
        </Reveal>

        <RevealGroup stagger={0.1} className="mt-7.75 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lp-sm:mt-11.75 lp-sm:grid-cols-3 lp-sm:gap-4 lp-lg:gap-5.75">
          {BENEFITS.map((benefit, index) => (
            <RevealItem
              as="article"
              effect="zoom"
              key={benefit.title}
              className={`${cardBase} sm:min-h-65 border-[#e6eef3] bg-[#f5fafe] px-3 pt-6.25 pb-5.5 max-lp-xs:px-2.25 lp-sm:min-h-62.5 lp-sm:px-3.75 lp-sm:py-7 lp-md:min-h-63.75 lp-md:px-5 lp-md:pb-7.5 lp-lg:px-7.25 ${
                index >= 3 ? "lp-sm:pt-9.5" : "lp-md:pt-9.25"
              }`}
            >
              <span className="mx-auto mb-4.5 flex size-14.25 flex-none items-center justify-center rounded-full bg-lp-mint text-[#31b780] lp-sm:mb-5.5 lp-sm:size-16 lp-md:size-19">
                <LandingIcon name={benefit.icon} className="size-5.75 lp-sm:size-6.5" />
              </span>
              <h3 className="mb-2.5 font-lp-display text-[14px] leading-[1.4] font-extrabold tracking-[-0.2px] text-lp-ink max-lp-xs:text-[13px] lp-sm:text-[16px] lp-sm:leading-[1.35] lp-sm:tracking-[-0.5px] lp-md:text-[17px] lp-lg:text-[19px]">
                {benefit.title}
              </h3>
              <p className="mx-auto max-w-72.5 text-[12px] leading-[1.6] text-lp-muted lp-sm:text-[14px] lp-lg:text-[15px]">
                {benefit.text}
              </p>
            </RevealItem>
          ))}

          <RevealItem
            as="article"
            effect="zoom"
            className={`${cardBase} min-h-72.5 border-lp-blue bg-lp-blue px-2.75 py-6 text-white max-lp-xs:px-2.25 lp-sm:min-h-77.5 lp-sm:px-3.75 lp-sm:py-6.25 lp-md:min-h-80 lp-md:px-5 lp-md:pt-7.5 lp-md:pb-7.25 lp-lg:px-7.25`}
          >
            <span className="font-lp-display text-[49px] leading-[1.1] font-extrabold tracking-[-2px] lp-sm:text-[65px] lp-sm:tracking-[-4px]">
              9
            </span>
            <h3 className="mt-1.5 mb-3 font-lp-display text-[14px] leading-[1.35] font-extrabold tracking-[-0.5px] lp-sm:mt-1 lp-sm:text-[17px] lp-md:text-[20px]">
              Cleaning services for
              <br />
              businesses and homes
            </h3>
            <p className="mx-auto mb-3.5 max-w-72.5 text-[10px] leading-[1.6] text-[#b6d9ed] lp-sm:mb-5.5 lp-sm:text-[12px] lp-md:text-[14px]">
              Offices · Medical · Retail · Warehouses · Post-construction ·
              Standard · Deep · Move-in/out · Airbnb
            </p>
            <LandingButton
              asChild
              tone="white"
              className="mt-auto min-h-9.25 gap-1.75 px-3.75 py-2.5 text-[11px] lp-sm:min-h-11.5 lp-sm:gap-3.25 lp-sm:px-6.25 lp-sm:py-3.25 lp-sm:text-[14px]"
            >
              <a href="#quote">
                Get a quote
                <LandingIcon name="sparkle" className="size-3.75 lp-sm:size-6.5" />
              </a>
            </LandingButton>
          </RevealItem>
        </RevealGroup>
      </LandingContainer>
    </section>
  );
}
