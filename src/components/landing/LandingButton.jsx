import { cva } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Pill buttons from the reference design, built on the shared shadcn Button.
export const landingButtonVariants = cva(
  "min-h-[52px] gap-[13px] rounded-full border border-transparent px-[25px] py-[13px] text-[16px] font-[750] whitespace-nowrap transition-[background-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 focus-visible:ring-0",
  {
    variants: {
      tone: {
        green:
          "bg-lp-green text-[#063c2d] hover:bg-[#08db79] hover:shadow-[0_5px_18px_#04c86b26]",
        outline: "border-[#a7b5c2] bg-transparent text-lp-ink hover:bg-[#edf7fb]",
        onDark:
          "border-[#8398a7] bg-transparent text-[#f6fbff] hover:bg-[#ffffff15]",
        white: "min-h-[46px] bg-white text-[14px] text-[#193942] hover:bg-white",
      },
    },
    defaultVariants: { tone: "green" },
  }
);

export default function LandingButton({ tone, className, ...props }) {
  return (
    <Button
      variant={null}
      size={null}
      // leading kept last: tailwind-merge drops line-height when a later font-size class is present.
      className={cn(landingButtonVariants({ tone }), className, "leading-[1.2]")}
      {...props}
    />
  );
}
