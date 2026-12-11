"use client";

import { motion } from "motion/react";

/**
 * Scroll-triggered entrance animations for the landing page.
 *
 *   <Reveal effect="zoom">…</Reveal>                 one element
 *   <RevealGroup stagger={0.1}>                      a set that animates in sequence
 *     <RevealItem effect="pop">…</RevealItem>
 *   </RevealGroup>
 *
 * `as` picks the rendered element (div, li, form, …) so the animation can sit on
 * an existing element instead of adding a wrapper that would change the layout.
 * Each plays once, when about a fifth of the element is on screen.
 * Visitors who ask for reduced motion get a plain fade (MotionConfig in LandingProvider).
 */

const EASE = [0.22, 1, 0.36, 1];

export const EFFECTS = {
  // Rises into place.
  "fade-up": { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  // Slides in from the left / right edge.
  "slide-left": { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
  "slide-right": { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
  // Grows from slightly smaller.
  zoom: { hidden: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1 } },
  // Settles from slightly larger.
  "zoom-out": { hidden: { opacity: 0, scale: 1.05 }, visible: { opacity: 1, scale: 1 } },
  // Springy scale-up, for small items.
  pop: {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 260, damping: 18 },
    },
  },
  // Comes into focus.
  blur: {
    hidden: { opacity: 0, y: 20, filter: "blur(12px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  // Tips up from lying flat, like a card being stood up.
  "flip-up": {
    hidden: { opacity: 0, y: 30, rotateX: -70, transformPerspective: 900 },
    visible: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 900 },
  },
  // Rises with a slight tilt that straightens out.
  swing: {
    hidden: { opacity: 0, y: 60, rotate: -4 },
    visible: { opacity: 1, y: 0, rotate: 0 },
  },
  // Wipes open from left to right. Only as a RevealItem (see below).
  wipe: {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: { clipPath: "inset(0 0% 0 0)" },
  },
};

const VIEWPORT = { once: true, amount: 0.2 };

function variantsFor(effect, duration, delay = 0) {
  const { hidden, visible } = EFFECTS[effect];
  return {
    hidden,
    visible: {
      ...visible,
      transition: { duration, ease: EASE, delay, ...visible.transition },
    },
  };
}

/** One element that animates in when scrolled into view. */
export function Reveal({ as = "div", effect = "fade-up", delay = 0, duration = 0.7, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={variantsFor(effect, duration, delay)}
      {...props}
    />
  );
}

/** Container whose RevealItem children animate in one after another. */
export function RevealGroup({ as = "div", stagger = 0.12, delay = 0, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...props}
    />
  );
}

/**
 * Child of a RevealGroup (or of another RevealItem); it starts when its parent
 * does, plus the group's stagger and its own `delay`.
 * Use this for "wipe": a fully clipped element never counts as on screen, so
 * it can't start itself and needs a parent to trigger it.
 */
export function RevealItem({ as = "div", effect = "fade-up", duration = 0.6, delay = 0, ...props }) {
  const Tag = motion[as];
  return <Tag variants={variantsFor(effect, duration, delay)} {...props} />;
}
