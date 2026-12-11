import Image from "next/image";
import LandingContainer from "./LandingContainer";
import LandingIcon from "./LandingIcon";
import QuoteForm from "./QuoteForm";
import { HERO_BENEFITS } from "./data";

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate bg-[#4d626f]">
      <Image
        src="/landing/cleaning-team.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[43%_center] lp-sm:object-[center_44%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#203b50eb,#213848bd)] lp-sm:bg-[linear-gradient(90deg,#233e50e8,#263a49b3_55%,#2236448c)]" />

      <LandingContainer className="grid grid-cols-1 items-center gap-9 pt-9.5 pb-11 lp-sm:min-h-[700px] lp-sm:grid-cols-[1fr_0.9fr] lp-sm:gap-8 lp-sm:py-[50px] lp-md:min-h-[730px] lp-md:grid-cols-[1fr_1fr] lp-md:gap-10 lp-md:py-[65px] lp-lg:min-h-[775px] lp-lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lp-lg:gap-16 lp-lg:py-[78px] lp-xl:gap-20">
        <div className="text-white">
          <span className="animate-in fade-in fill-mode-both duration-700 slide-in-from-left-8 mb-5.5 inline-flex items-center gap-1.5 rounded-full bg-[#0999d0] px-2.75 py-1.75 text-[11px] font-[550] lp-sm:mb-6.25 lp-sm:px-2.5 lp-md:px-3.25 lp-md:py-2 lp-md:text-[14px]">
            Top-Rated <span aria-hidden="true" className="opacity-50">|</span> Same-day service available
          </span>

          <h1
            id="hero-heading"
            className="animate-in fade-in fill-mode-both duration-700 slide-in-from-left-8 delay-150 max-w-[440px] font-lp-display text-[44px] leading-[1.08] font-extrabold tracking-[-1.8px] max-lp-xs:text-[39px] lp-sm:max-w-[690px] lp-sm:text-[42px] lp-sm:tracking-[-1.5px] lp-md:text-[49px] lp-md:tracking-[-2px] lp-lg:text-[59px]"
          >
            <span className="text-[#08d46e]">Commercial and office cleaning</span> across South Florida
          </h1>

          <p className="animate-in fade-in fill-mode-both duration-700 slide-in-from-left-8 delay-300 mt-5.25 max-w-[580px] text-[16px] leading-[1.65] text-[#d2dce2] lp-sm:mt-6 lp-sm:leading-[1.55] lp-md:text-[17px] lp-lg:text-[19px]">
            Dependable janitorial services for offices, medical facilities,
            retail spaces and warehouses. We work around your business hours,
            bring every supply and follow a checklist on every visit. We clean
            homes too.
          </p>

          <ul className="animate-in fade-in fill-mode-both duration-700 slide-in-from-left-8 delay-450 my-5.5 grid grid-cols-2 gap-x-2.25 gap-y-2.75 max-lp-xs:grid-cols-1 lp-sm:my-5.75 lp-sm:grid-cols-1 lp-sm:gap-2 lp-md:grid-cols-2 lp-md:gap-2.5 lp-lg:gap-x-4.5 lp-lg:gap-y-3.25">
            {HERO_BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-1.5 text-[11px] leading-[1.45] font-[550] max-lp-xs:text-[12px] lp-sm:items-center lp-sm:gap-2 lp-sm:text-[13px] lp-sm:leading-normal lp-md:text-[12px] lp-lg:text-[14px]"
              >
                <LandingIcon
                  name="check"
                  strokeWidth={2}
                  className="mt-px size-4 text-[#58e1a2] lp-sm:mt-0 lp-sm:size-5"
                />
                {benefit}
              </li>
            ))}
          </ul>

          <a
            href="#reviews"
            className="animate-in fade-in fill-mode-both duration-700 slide-in-from-bottom-4 delay-600 inline-flex items-center gap-2.5 rounded-xl border border-[#dbe3e8] bg-white py-1.5 pr-3 pl-1.5 text-[12px] leading-[1.3] text-[#526071] lp-sm:gap-3.25 lp-sm:rounded-3.75 lp-sm:py-2 lp-sm:pr-3.75 lp-sm:pl-2 lp-sm:text-[14px]"
          >
            <Image
              src="/landing/google-five-star-badge.png"
              alt=""
              width={128}
              height={122}
              className="h-auto w-[52px] flex-none object-contain lp-sm:w-16"
            />
            <span>
              <strong className="font-[750]">Five-star</strong>
              <br />
              Google reviews
            </span>
          </a>
        </div>

        <QuoteForm />
      </LandingContainer>
    </section>
  );
}
