import { cn } from "@/lib/utils";
import LandingButton from "./LandingButton";
import LandingContainer from "./LandingContainer";
import LandingIcon from "./LandingIcon";
import { PHONE_DISPLAY, PHONE_HREF } from "./data";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const ctaButtonClass =
  "min-h-11.25 min-w-[190px] px-4.25 py-3 text-[13px] lp-sm:min-h-[52px] lp-sm:min-w-0 lp-sm:px-6.25 lp-sm:py-3.25 lp-sm:text-[16px]";

const BUBBLES = [
  "left-[5%] bottom-[46px] size-5 bg-white lp-sm:bottom-[82px] lp-sm:size-[33px]",
  "left-[20%] bottom-18 size-2 bg-[#ffffffbd] lp-sm:left-[27%] lp-sm:bottom-[91px] lp-sm:size-3.5",
  "right-[18%] bottom-[52px] size-3.5 bg-white lp-sm:right-[23%] lp-sm:bottom-18 lp-sm:size-6.75",
  "right-[4%] bottom-[66px] size-6.25 lp-sm:bottom-[108px] lp-sm:size-[41px]",
];

export default function CtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="pt-6.25 pb-3.75 lp-sm:pt-10 lp-sm:pb-11.25">
      <LandingContainer>
        <Reveal
          effect="zoom-out"
          duration={0.9}
          className="relative isolate flex min-h-[450px] items-center justify-center overflow-hidden rounded-t-5.25 bg-[image:linear-gradient(#173849c9,#173849de),url(/landing/clean-workplace.jpg)] bg-cover bg-[position:39%_center] text-white lp-sm:min-h-[455px] lp-sm:rounded-t-[26px] lp-sm:bg-[position:center_57%] lp-md:min-h-[490px]">
          <RevealGroup stagger={0.15} delay={0.3} className="relative z-[2] max-w-[760px] px-4.5 pt-13.75 pb-[85px] text-center lp-sm:px-6.25 lp-sm:pt-[65px] lp-sm:pb-[95px]">
            <RevealItem
              as="h2"
              id="cta-heading"
              className="font-lp-display text-[36px] leading-[1.1] font-extrabold tracking-[-1.4px] lp-sm:text-[44px] lp-sm:tracking-[-1.9px] lp-md:text-[50px]"
            >
              Ready for a spotless
              <br />
              workplace?
            </RevealItem>
            <RevealItem as="p" className="mx-auto mt-5.25 mb-6 max-w-[300px] text-[14px] leading-[1.7] text-[#b9ccd8] lp-sm:mt-6.25 lp-sm:mb-7 lp-sm:max-w-[540px] lp-sm:text-[17px] lp-sm:leading-normal lp-md:max-w-[670px] lp-md:text-[18px]">
              Let us handle the cleaning while you focus on your business. Get a
              free, no-obligation quote today.
            </RevealItem>
            <RevealItem className="flex flex-col flex-wrap items-center justify-center gap-2.25 lp-sm:flex-row lp-sm:gap-3.25">
              <LandingButton asChild className={ctaButtonClass}>
                <a href="#quote">
                  Get a free quote
                  <LandingIcon name="sparkle" />
                </a>
              </LandingButton>
              <LandingButton asChild tone="onDark" className={ctaButtonClass}>
                <a href={PHONE_HREF}>
                  <LandingIcon name="phone" />
                  {PHONE_DISPLAY}
                </a>
              </LandingButton>
            </RevealItem>
          </RevealGroup>

          {/* Bubbles drift up and down, each on its own rhythm. */}
          {BUBBLES.map((bubble, index) => (
            <span
              key={bubble}
              aria-hidden="true"
              style={{ animationDuration: `${5 + index * 1.5}s`, animationDelay: `${index * -1.3}s` }}
              className={cn(
                "pointer-events-none absolute animate-float rounded-full border-2 border-[#ffffff9c] motion-reduce:animate-none",
                bubble
              )}
            />
          ))}

          <svg
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -bottom-px left-0 z-[3] h-12.25 w-full fill-white lp-sm:h-20.75"
          >
            <path d="M0 78Q65 15 135 78Q180 48 220 91Q310-10 397 81Q448 35 500 85Q614-40 727 80Q778 46 827 84Q931-5 1025 78Q1124 13 1200 49V100H0Z" />
          </svg>
        </Reveal>
      </LandingContainer>
    </section>
  );
}
