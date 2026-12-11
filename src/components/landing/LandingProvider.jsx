"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "motion/react";
import InfoDialog from "./InfoDialog";
import { scrollToSection } from "./scrollToSection";

const LandingContext = createContext(null);

/**
 * Shared state for the landing page: the selected service (kept in sync
 * between the quote form, the comparison picker and footer links), the ZIP
 * carried over from the service-area check, and the info dialog.
 * The service starts empty so the quote form asks the visitor to choose one.
 */
export function LandingProvider({ children }) {
  const [service, setService] = useState("");
  const [zip, setZip] = useState("");
  const [requestedArea, setRequestedArea] = useState("");
  const [dialog, setDialog] = useState(null);

  const openDialog = useCallback((key) => setDialog(key), []);

  // Arriving from another page via a header link like "/#our-work": scroll to
  // that section once the page has rendered, in case Next.js reset to the top.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => scrollToSection(id), 150);
    return () => window.clearTimeout(timer);
  }, []);

  const value = useMemo(
    () => ({
      service,
      setService,
      zip,
      setZip,
      requestedArea,
      setRequestedArea,
      openDialog,
    }),
    [service, zip, requestedArea, openDialog]
  );

  return (
    <LandingContext.Provider value={value}>
      {/* Entrance animations drop their movement for visitors who prefer reduced motion. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <InfoDialog
        dialogKey={dialog}
        onOpenChange={(open) => !open && setDialog(null)}
      />
    </LandingContext.Provider>
  );
}

export function useLanding() {
  const context = useContext(LandingContext);
  if (!context) {
    throw new Error("useLanding must be used inside <LandingProvider>");
  }
  return context;
}
