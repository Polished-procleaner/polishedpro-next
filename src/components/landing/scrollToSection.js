// Smooth-scrolls to a landing page section for header links like "/#our-work".
//
// Next.js' own hash handling scrolls to the top of the page whenever it can't
// find the target at the moment of navigation, so on the landing page we do
// the scroll ourselves. The section lands below the sticky header thanks to
// `scroll-padding-top` in globals.css.

/** The section id of a "/#id" link, or null for any other link. */
export function landingHashId(href) {
  return typeof href === "string" && href.startsWith("/#") ? href.slice(2) : null;
}

/** Scrolls to the section with this id. Returns false if it isn't on the page. */
export function scrollToSection(id) {
  const target = id && document.getElementById(id);
  if (!target) return false;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  window.history.replaceState(window.history.state, "", `#${id}`);
  return true;
}

/**
 * Click handler for a "/#id" link. On the landing page it scrolls to the
 * section instead of navigating; elsewhere the link navigates to "/#id" as usual.
 * `delay` lets a closing menu release its scroll lock before scrolling.
 */
export function handleSectionLinkClick(event, href, { delay = 0 } = {}) {
  const id = landingHashId(href);
  if (!id || window.location.pathname !== "/" || !document.getElementById(id)) return;
  event.preventDefault();
  if (delay) window.setTimeout(() => scrollToSection(id), delay);
  else scrollToSection(id);
}
