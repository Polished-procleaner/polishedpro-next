"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import LandingContainer, { Eyebrow, SectionHeading } from "./LandingContainer";
import { GOOGLE_REVIEWS_URL, REVIEW_AVATARS } from "./data";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const stageHeight = "h-[960px] lp-sm:h-[940px] lp-md:h-[900px]";
const ROTATE_MS = 30000;
const CLAMP_CHARS = 220;

const STARS = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

// Used when the reviews API can't be reached.
const FALLBACK = {
  totalReviewCount: 82,
  averageRating: 5,
  reviews: [
    {
      reviewId: "fallback",
      reviewer: { displayName: "Dave Blount" },
      starRating: "FIVE",
      comment:
        "PolishedPro Cleaners are always professional, reliable and do a great job keeping our office spotless. Highly recommend.",
    },
  ],
};

const initialsOf = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "★";

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : null;

// Google review text can contain "(Translated by Google)" blocks; keep the readable part.
const cleanComment = (text = "") =>
  text.split("(Original)")[0].replace("(Translated by Google)", "").trim();

function ReviewerAvatar({ review, className }) {
  const [failed, setFailed] = useState(false);
  const photo = review.reviewer?.profilePhotoUrl;
  return photo && !failed ? (
    // Google profile photos: plain <img> with no referrer, as they can refuse hotlinked requests.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("size-full rounded-full object-cover", className)}
    />
  ) : (
    <span className={className}>{initialsOf(review.reviewer?.displayName)}</span>
  );
}

export default function TestimonialsCarousel({ data }) {
  const { reviews, totalReviewCount, averageRating } = data ?? FALLBACK;
  const count = reviews.length;
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (step) => {
      setExpanded(false);
      setIndex((current) => (current + step + count) % count);
    },
    [count]
  );

  // Advance every 30 seconds. Re-runs whenever the review changes, so a manual
  // prev/next restarts the 30s countdown. Pauses only while a long review is
  // expanded or a keyboard user is inside the card; hovering and clicking the
  // arrows don't pause it (a clicked arrow keeps focus, which used to stop
  // the rotation until the visitor clicked elsewhere).
  useEffect(() => {
    if (count < 2 || paused || expanded) return;
    const timer = setTimeout(() => go(1), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [index, count, paused, expanded, go]);

  const review = reviews[index];
  const name = review.reviewer?.displayName || "Google reviewer";
  const comment = cleanComment(review.comment);
  const isLong = comment.length > CLAMP_CHARS;
  const stars = STARS[review.starRating] ?? 5;
  const date = formatDate(review.createTime);
  const avgStars = Math.round(averageRating);

  // Floating avatars show the current reviewer (outlined slot) and the next ones up.
  const upcoming = REVIEW_AVATARS.map((avatar, i) => ({
    ...avatar,
    review: reviews[(index + i) % count],
  }));

  return (
    <RevealGroup
      as="section"
      stagger={0.12}
      id="reviews"
      aria-labelledby="reviews-heading"
      className={cn("relative overflow-hidden bg-white", stageHeight)}
    >
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[-40%] h-full w-[170%] opacity-80 lp-sm:left-0 lp-sm:w-full lp-sm:opacity-100"
      >
        <path
          d="M65 205C330 155 480 680 770 655S1120 415 1380 500"
          fill="none"
          stroke="#e2f6ec"
          strokeWidth="45"
          strokeLinecap="round"
        />
      </svg>

      <LandingContainer className={cn("relative", stageHeight)}>
        {upcoming.map((avatar) => (
          <RevealItem
            effect="pop"
            key={avatar.initials}
            aria-hidden="true"
            className={cn(
              "absolute grid place-items-center overflow-hidden rounded-full border-4 border-white font-[750] shadow-[0_10px_16px_#192f3e25] transition-transform duration-200 select-none hover:-translate-y-1.75 lp-sm:border-[5px]",
              avatar.className
            )}
          >
            {initialsOf(avatar.review.reviewer?.displayName)}
          </RevealItem>
        ))}

        <Reveal effect="blur" className="absolute top-37.75 left-0 w-full text-center lp-sm:top-38.75 lp-sm:left-[17%] lp-sm:w-[65%] lp-md:top-58.75 lp-md:left-[23%] lp-md:w-1/2 lp-lg:left-[27%] lp-lg:w-[44%]">
          <Eyebrow className="mb-3.25 lp-sm:mb-3.25">Testimonials</Eyebrow>
          <SectionHeading
            id="reviews-heading"
            className="text-[31px] lp-sm:text-[37px] lp-sm:whitespace-nowrap lp-lg:text-[44px]"
          >
            What our clients say
          </SectionHeading>
          <p className="mx-auto mt-3.25 mb-4.5 max-w-82.5 text-[14px] text-lp-muted lp-sm:mt-2.75 lp-sm:mb-4 lp-sm:max-w-105 lp-sm:text-[16px] lp-md:max-w-[320px] lp-lg:max-w-95">
            Real Google reviews from offices, clinics and homes. Use the arrows to
            read more.
          </p>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e5edf1] bg-white px-2.75 py-1.75 text-[11px] max-lp-xs:text-[10px] lp-sm:gap-2.25 lp-sm:px-3 lp-sm:py-2 lp-sm:text-[13px] lp-lg:px-4.25"
          >
            <span
              aria-label={`${averageRating} out of 5 stars`}
              className="text-[15px] tracking-[1px] whitespace-nowrap text-[#ffa900] lp-sm:text-[18px] lp-sm:tracking-[2px]"
            >
              {"★".repeat(avgStars)}
              <span className="text-[#d9dee3]">{"★".repeat(5 - avgStars)}</span>
            </span>
            <span className="text-lp-muted">
              <strong className="font-[750] text-lp-ink">{totalReviewCount} reviews</strong> on Google
            </span>
          </a>
        </Reveal>

        <Reveal
          effect="swing"
          delay={0.2}
          duration={0.9}
          className="absolute top-97.5 right-[5%] w-[82%] max-w-87.5 lp-sm:top-101.25 lp-sm:right-[8%] lp-sm:w-88.75 lp-sm:max-w-none lp-md:top-83.75 lp-md:right-0 lp-md:w-82.5 lp-lg:top-76 lp-lg:w-99.5"
          onFocus={(event) => setPaused(event.target.matches(":focus-visible"))}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -top-20 left-[87%] hidden size-17.5 -translate-x-1/2 place-items-center overflow-hidden rounded-full border-[5px] border-white bg-[#dff4ff] text-[25px] font-[750] text-[#09779f] shadow-[0_0_0_10px_#c4f3dd,0_0_0_20px_#edfdf5] lp-sm:grid lp-md:-top-40.75 lp-md:left-1/2 lp-md:size-30 lp-md:border-[9px] lp-md:text-[40px] lp-md:shadow-[0_0_0_17px_#c4f3dd,0_0_0_34px_#edfdf5] lp-lg:-top-42.5 lp-lg:size-34.5"
          >
            <ReviewerAvatar key={review.reviewId} review={review} />
          </div>

          <article
            aria-roledescription="slide"
            aria-label={`Review ${index + 1} of ${count}`}
            aria-live={paused ? "polite" : "off"}
            className="relative flex w-full flex-col items-start rounded-[23px] border border-[#0781b9] bg-[#087db7] p-6 text-left text-white shadow-[0_25px_35px_#1a374959] max-lp-xs:p-5.25 lp-sm:rounded-[25px] lp-sm:p-6.25 lp-lg:px-7.25 lp-lg:pt-7 lp-lg:pb-6.25"
          >
            {/* Date pill on the left, carousel controls on the right. */}
            <div className="mb-3.75 flex w-full items-center justify-between gap-3 lp-sm:mb-4.5">
              <span className="inline-block rounded-full bg-[#ffffff1c] px-2.5 py-1 text-[10px] whitespace-nowrap text-[#d0eaf7] lp-sm:text-[12px]">
                Google review{date ? ` · ${date}` : ""}
              </span>
              {count > 1 && (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous review"
                    className="grid size-7.5 place-items-center rounded-full bg-[#ffffff1c] text-white transition-colors hover:bg-[#ffffff33] lp-sm:size-8"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <span className="min-w-10 text-center text-[11px] font-[650] text-[#d0eaf7] tabular-nums lp-sm:text-[12px]">
                    {index + 1} / {count}
                  </span>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next review"
                    className="grid size-7.5 place-items-center rounded-full bg-[#ffffff1c] text-white transition-colors hover:bg-[#ffffff33] lp-sm:size-8"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              )}
            </div>
            <div key={review.reviewId} className="flex w-full animate-in flex-col items-start duration-500 fade-in">
              <q
                className={cn(
                  "text-[16px] leading-[1.6] text-[#dcf0fb] italic max-lp-xs:text-[15px] lp-sm:leading-[1.55] lp-lg:text-[18px]",
                  expanded && "max-h-60 overflow-y-auto pr-1"
                )}
              >
                {isLong && !expanded ? `${comment.slice(0, CLAMP_CHARS).trimEnd()}…` : comment}
              </q>
              {isLong && (
                <button
                  type="button"
                  onClick={() => setExpanded((value) => !value)}
                  className="mt-2 text-[13px] font-[650] text-white underline underline-offset-[3px]"
                >
                  {expanded ? "Show less" : "Read more"}
                </button>
              )}
              <strong className="mt-4.25 mb-1.75 text-[18px] font-[750] lp-sm:mt-4.5 lp-sm:text-[20px]">
                {name}
              </strong>
              <span className="text-[14px] text-[#d3e8f2]">
                <span aria-hidden="true" className="tracking-[2px] whitespace-nowrap text-[#ffa900]">
                  {"★".repeat(stars)}
                </span>{" "}
                {stars.toFixed(1)}
              </span>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4.25 text-[11px] leading-[1.4] text-[#a2d4eb] hover:text-white hover:underline lp-sm:mt-5.75 lp-sm:text-[13px]"
              >
                Read all {totalReviewCount} reviews on Google
              </a>
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-7.5 bottom-6 font-serif text-[55px] leading-none text-[#ffffff40]"
            >
              ”
            </span>
          </article>
        </Reveal>
      </LandingContainer>
    </RevealGroup>
  );
}
