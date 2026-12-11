"use client";

import { usePathname } from "next/navigation";

// Routes that render their own header and footer (the new landing page).
const ROUTES_WITHOUT_SITE_CHROME = ["/"];

/**
 * Wraps pages in the site-wide header/footer, except on routes listed above.
 * Header and footer are passed in from the (server) root layout.
 */
export default function SiteChrome({ header, footer, children }) {
  const pathname = usePathname() || "/";

  if (ROUTES_WITHOUT_SITE_CHROME.includes(pathname)) {
    return children;
  }

  return (
    <>
      {header}
      <main className="grow">{children}</main>
      {footer}
    </>
  );
}
