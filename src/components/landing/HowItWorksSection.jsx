import LandingContainer, { Eyebrow, SectionHeading } from "./LandingContainer";
import { STEPS } from "./data";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="bg-lp-pale py-14 lp-sm:py-17.5 lp-md:pt-[95px] lp-md:pb-24"
    >
      <LandingContainer>
        <Reveal effect="fade-up" className="text-center">
          <Eyebrow>How it works</Eyebrow>
          <SectionHeading
            id="how-heading"
            className="mx-auto mb-3.25 max-w-[320px] text-[30px] lp-sm:max-w-none lp-sm:text-[35px] lp-md:text-[42px]"
          >
            Getting started takes a minute
          </SectionHeading>
        </Reveal>

        <RevealGroup as="ol" stagger={0.18} delay={0.1} className="mt-7.25 grid grid-cols-1 gap-3.5 lp-sm:mt-8.75 lp-sm:grid-cols-3 lp-sm:gap-3.75 lp-md:mt-[46px] lp-md:gap-6.25">
          {STEPS.map((step, index) => (
            <RevealItem
              as="li"
              effect="flip-up"
              duration={0.8}
              key={step.title}
              className="group relative min-h-[133px] overflow-hidden rounded-[20px] border border-[#e2eaf0] bg-white py-5.75 pr-5.75 pl-20.75 transition-[translate] duration-300 hover:-translate-y-2 lp-sm:min-h-0 lp-sm:rounded-3xl lp-sm:px-4.5 lp-sm:py-5.5 lp-md:p-6 lp-lg:px-7 lp-lg:pt-6.75 lp-lg:pb-[31px]"
            >
              {/* Gradient bar that grows across the top on hover, as on the services page cards. */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-1 w-full origin-center scale-x-0 bg-gradient-to-r from-sky-500 to-green-500 transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="absolute top-6.25 left-5.5 grid size-10 place-items-center rounded-full bg-[#067bab] text-[16px] font-[650] text-white lp-sm:static lp-sm:mb-4 lp-sm:size-[42px] lp-sm:text-[18px] lp-md:size-12">
                {index + 1}
              </span>
              <h3 className="mb-2 font-lp-display text-[17px] leading-[1.35] font-extrabold tracking-[-0.5px] text-lp-ink lp-sm:mb-2.5 lp-md:text-[18px] lp-lg:text-[20px]">
                {step.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-lp-muted lp-md:text-[16px]">
                {step.text}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </LandingContainer>
    </section>
  );
}
