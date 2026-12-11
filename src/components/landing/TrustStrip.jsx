import LandingContainer from "./LandingContainer";
import LandingIcon from "./LandingIcon";
import { TRUST_ITEMS } from "./data";
import { RevealGroup, RevealItem } from "./Reveal";

export default function TrustStrip() {
  return (
    <RevealGroup as="section" stagger={0.12} aria-label="The PolishedPro promise" className="bg-white">
      <LandingContainer className="grid grid-cols-2 items-center gap-x-3.5 gap-y-5.75 py-6.5 lp-sm:gap-x-4 lp-sm:gap-y-6.25 lp-sm:py-6.25 lp-md:min-h-32.5 lp-md:grid-cols-4 lp-md:gap-4 lp-md:py-0 lp-lg:gap-6">
        {TRUST_ITEMS.map((item) => (
          <RevealItem effect="pop" key={item.title} className="flex items-start gap-2.25 lp-sm:items-center lp-sm:gap-2.5 lp-lg:gap-3.25">
            <span className="flex size-8.5 flex-none items-center justify-center rounded-full bg-lp-mint text-[#31b780] lp-sm:size-10.75 lp-lg:size-12.75">
              <LandingIcon name={item.icon} className="size-4.5 lp-sm:size-5.5" />
            </span>
            <div>
              <strong className="block text-[12px] leading-tight font-[750] text-lp-ink lp-sm:text-[15px] lp-md:text-[14px] lp-lg:text-[16px]">
                {item.title}
              </strong>
              <p className="mt-0.5 text-[11px] leading-[1.4] text-lp-muted lp-sm:text-[13px] lp-sm:leading-[1.3] lp-md:max-w-43.75 lp-lg:text-[14px]">
                {item.text}
              </p>
            </div>
          </RevealItem>
        ))}
      </LandingContainer>
    </RevealGroup>
  );
}
