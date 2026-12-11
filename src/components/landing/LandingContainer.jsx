import { cn } from "@/lib/utils";

export default function LandingContainer({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "mx-auto w-[calc(100%-40px)] max-lp-xs:w-[calc(100%-32px)] lp-sm:w-[calc(100%-64px)] lp-lg:w-[min(1200px,calc(100%-80px))]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Small uppercase label above section headings. */
export function Eyebrow({ className, children }) {
  return (
    <span
      className={cn(
        "mb-3 block text-[10px] font-extrabold tracking-[1.3px] text-[#0e87ba] uppercase lp-sm:mb-3.75 lp-sm:text-[13px] lp-sm:tracking-[1.5px]",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Section h2 with the reference type scale. */
export function SectionHeading({ className, children, ...props }) {
  return (
    <h2
      className={cn(
        "font-lp-display text-[31px] font-extrabold tracking-[-1.1px] text-lp-ink lp-sm:text-[35px] lp-sm:tracking-[-1.6px] lp-md:text-[42px]",
        className,
        // Kept last: tailwind-merge drops line-height when a later font-size class is passed in.
        "leading-[1.15]"
      )}
      {...props}
    >
      {children}
    </h2>
  );
}

/** Intro paragraph under section headings. */
export function SectionLead({ className, children }) {
  return (
    <p
      className={cn(
        "mt-2.5 text-[15px] text-lp-muted lp-sm:mt-0 lp-sm:text-[17px]",
        className,
        "leading-[1.65] lp-sm:leading-[1.6]"
      )}
    >
      {children}
    </p>
  );
}
