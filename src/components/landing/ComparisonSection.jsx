"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import LandingButton from "./LandingButton";
import { Reveal } from "./Reveal";
import LandingContainer, { Eyebrow, SectionHeading, SectionLead } from "./LandingContainer";
import LandingIcon from "./LandingIcon";
import { useLanding } from "./LandingProvider";
import { COMPARISON_SCENES, DEFAULT_SERVICE } from "./data";

const sceneFor = (service) => COMPARISON_SCENES.find((scene) => scene.service === service);
const clamp = (value) => Math.max(0, Math.min(100, Math.round(value)));

// Decoded images are cached so switching back to a scene is instant.
const decodedScenes = new Map();
function preloadScene(src) {
  if (!decodedScenes.has(src)) {
    const image = new window.Image();
    image.src = src;
    const promise = image
      .decode()
      .then(() => image)
      .catch((error) => {
        decodedScenes.delete(src);
        throw error;
      });
    decodedScenes.set(src, promise);
  }
  return decodedScenes.get(src);
}

function BeforeAfterSlider({ scene, position, setPosition, loading }) {
  const frameRef = useRef(null);

  const positionFromPointer = (event) => {
    const bounds = frameRef.current.getBoundingClientRect();
    setPosition(((event.clientX - bounds.left) / bounds.width) * 100);
  };

  const imageClass =
    "pointer-events-none absolute top-0 h-full w-[200%] max-w-none object-fill select-none [-webkit-user-drag:none]";

  return (
    <div
      ref={frameRef}
      aria-busy={loading}
      style={{ "--position": `${position}%` }}
      className="relative isolate flex aspect-[3/2] overflow-hidden rounded-[18px] bg-[#e0e6e4] focus-within:outline-3 focus-within:outline-offset-[5px] focus-within:outline-lp-blue focus-within:outline-solid lp-sm:rounded-[23px]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={scene.file}
          alt={`Illustrative ${scene.subject} before cleaning, with dust and untidy surfaces`}
          width={2172}
          height={724}
          draggable={false}
          sizes="(min-width: 900px) 1300px, 200vw"
          className={cn(imageClass, "left-0")}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 overflow-hidden [clip-path:inset(0_0_0_var(--position))] will-change-[clip-path]">
        <Image
          src={scene.file}
          alt={`The same illustrative ${scene.subject} after cleaning, with spotless surfaces`}
          width={2172}
          height={724}
          draggable={false}
          sizes="(min-width: 900px) 1300px, 200vw"
          className={cn(imageClass, "-left-full")}
        />
      </div>

      {[
        { label: "Before", value: 100, aria: "Show full before image", side: "left-3 lp-sm:left-[18px]" },
        { label: "After", value: 0, aria: "Show full after image", side: "right-3 lp-sm:right-[18px]" },
      ].map((button) => (
        <button
          key={button.label}
          type="button"
          aria-label={button.aria}
          onClick={() => !loading && setPosition(button.value)}
          className={cn(
            "absolute top-3.25 z-[5] rounded-full border border-[#ffffff30] bg-[#1c3d50e8] px-2.5 py-1.25 text-[11px] font-[650] text-white backdrop-blur-[5px] transition-colors duration-150 hover:bg-[#0c81b8] lp-sm:top-4.25 lp-sm:px-3.25 lp-sm:py-1.75 lp-sm:text-[13px]",
            button.side
          )}
        >
          {button.label}
        </button>
      ))}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-[var(--position)] z-[3] w-0.75 -translate-x-1/2 bg-white"
      >
        <span className="absolute top-1/2 left-1/2 grid size-[39px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[24px] font-[650] text-lp-ink shadow-[0_2px_12px_#102c3e33] lp-sm:size-12 lp-sm:text-[29px]">
          ↔
        </span>
      </span>

      <input
        id="comparison-slider"
        type="range"
        min="0"
        max="100"
        value={position}
        disabled={loading}
        aria-label="Before and after comparison"
        aria-valuetext={`${position}% before, ${100 - position}% after`}
        onChange={(event) => setPosition(Number(event.target.value))}
        onPointerDown={(event) => {
          if (loading || (event.pointerType === "mouse" && event.button !== 0)) return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          event.currentTarget.setPointerCapture(event.pointerId);
          positionFromPointer(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) positionFromPointer(event);
        }}
        onPointerUp={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          positionFromPointer(event);
          event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        className="absolute inset-0 z-[4] m-0 size-full cursor-ew-resize touch-pan-y opacity-0 disabled:cursor-wait"
      />

      {loading && (
        <div className="absolute inset-0 z-[5] grid place-items-center bg-[#eaf3f8] text-[14px] text-[#426276]">
          Loading comparison…
        </div>
      )}
    </div>
  );
}

export default function ComparisonSection() {
  const { service: chosenService, setService } = useLanding();
  // Until the visitor picks a service, the comparison shows the default one.
  const service = chosenService || DEFAULT_SERVICE;
  const [currentScene, setCurrentScene] = useState(() => sceneFor(DEFAULT_SERVICE));
  const [position, setPositionState] = useState(50);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retryToken, setRetryToken] = useState(0);
  const requestRef = useRef(0);

  const setPosition = useCallback((value) => setPositionState(clamp(value)), []);

  // Warm the cache for every scene once the browser is idle.
  useEffect(() => {
    const warm = () =>
      COMPARISON_SCENES.forEach((scene) => preloadScene(scene.file).catch(() => {}));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(warm);
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(warm, 1000);
    return () => window.clearTimeout(id);
  }, []);

  // Swap the comparison scene when the selected service changes (from the
  // picker, the quote form select or a footer link). Services without a
  // scene keep the current comparison on screen.
  useEffect(() => {
    const request = ++requestRef.current;
    const scene = sceneFor(service);
    setError("");
    if (!scene || scene.service === currentScene.service) {
      setLoading(false);
      return;
    }
    setLoading(true);
    preloadScene(scene.file)
      .then(() => {
        if (request !== requestRef.current) return;
        setCurrentScene(scene);
        setPositionState(50);
      })
      .catch(() => {
        if (request !== requestRef.current) return;
        setError("This comparison could not load. Please select the service again to retry.");
      })
      .finally(() => {
        if (request === requestRef.current) setLoading(false);
      });
    // currentScene is intentionally not a dependency: only a service change
    // (or an explicit retry) triggers a swap.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service, retryToken]);

  const chooseService = (value) => {
    // Re-selecting the same service retries a failed load.
    if (value === chosenService) setRetryToken((token) => token + 1);
    else setService(value);
  };

  const selectedScene = sceneFor(service);
  const tagline =
    selectedScene?.tagline ?? `Let’s find the right plan for ${service.toLowerCase()}.`;

  return (
    <section
      id="our-work"
      aria-labelledby="comparison-heading"
      className="bg-lp-pale py-13.75 lp-sm:py-17.5 lp-md:pt-[95px] lp-md:pb-[97px]"
    >
      <LandingContainer>
        <Reveal effect="fade-up">
          <Eyebrow>Before &amp; after</Eyebrow>
          <SectionHeading id="comparison-heading" className="mb-3.25">
            See the difference for yourself
          </SectionHeading>
          <SectionLead>
            A fresh perspective on every space. Choose a service and drag to see
            an illustrative before-and-after.
          </SectionLead>
        </Reveal>

        <div className="mt-6.75 grid grid-cols-1 gap-6.5 lp-sm:mt-[39px] lp-sm:gap-6.75 lp-md:grid-cols-[1.65fr_1fr] lp-md:gap-6.25 lp-lg:grid-cols-[1.9fr_1fr] lp-lg:gap-8.5">
          <Reveal effect="zoom" delay={0.1}>
            <BeforeAfterSlider
              scene={currentScene}
              position={position}
              setPosition={setPosition}
              loading={loading}
            />
            <div className="mt-3 flex justify-between gap-3.75 text-[12px] lp-sm:mt-3.75 lp-sm:text-[14px]">
              <strong className="font-[650] text-lp-ink">{currentScene.service}</strong>
              <span className="text-lp-muted">
                <span aria-hidden="true" className="mr-1.25">↔</span>
                Drag to compare
              </span>
            </div>
            <p className="mt-2.5 text-[12px] text-[#7c8c98]">
              AI-created examples to illustrate each service.
            </p>
            <p role="status" className="text-[14px] text-[#9b3c25] empty:hidden [&:not(:empty)]:mt-2.5">
              {error}
            </p>
          </Reveal>

          <Reveal effect="slide-right" delay={0.25}>
            <p id="service-picker-label" className="mb-3 text-[14px] text-[#536575] lp-sm:mb-2.75 lp-sm:text-[15px]">
              Choose a service
            </p>
            <div
              role="group"
              aria-labelledby="service-picker-label"
              className="grid grid-cols-1 gap-2.5 lp-sm:grid-cols-2 lp-md:grid-cols-1"
            >
              {COMPARISON_SCENES.map((scene) => {
                const active = scene.service === service;
                return (
                  <button
                    key={scene.service}
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseService(scene.service)}
                    className={cn(
                      "relative flex min-h-[92px] flex-col justify-center gap-1.25 rounded-[13px] bg-white text-left transition-[border-color,box-shadow] duration-200 lp-sm:min-h-0 lp-sm:justify-start lp-sm:gap-0.75 lp-sm:rounded-2xl",
                      active
                        ? "border-2 border-[#0788c4] px-[11.5px] py-[13.5px] shadow-[0_5px_14px_#1b699633] lp-sm:px-[13.5px] lp-sm:py-[13.5px] lp-lg:px-[18.5px] lp-lg:py-[14.5px]"
                        : "border-[1.5px] border-lp-line px-3 py-3.5 hover:border-lp-blue lp-sm:px-3.5 lp-sm:py-3.5 lp-lg:px-4.75 lp-lg:py-3.75"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-1/2 right-3.5 h-12 w-18 -translate-y-1/2 rounded-[9px] bg-[length:200%_100%] bg-right bg-no-repeat lp-sm:size-[54px]",
                        scene.thumbClass
                      )}
                    />
                    <strong className="pr-[86px] text-[14px] leading-tight font-[750] text-lp-ink lp-sm:pr-[66px] lp-sm:text-[17px] lp-md:text-[16px] lp-lg:text-[17px]">
                      {scene.service}
                    </strong>
                    <span className="pr-[86px] text-[12px] leading-[1.5] text-lp-muted lp-sm:pr-[66px] lp-sm:text-[14px] lp-sm:leading-[1.4] lp-md:text-[13px] lp-lg:text-[14px]">
                      {scene.summary}
                    </span>
                  </button>
                );
              })}
            </div>
            <p
              role="status"
              className="mt-3.5 block min-h-4.5 text-[12px] leading-[1.35] text-lp-muted lp-sm:mt-2.75 lp-sm:mr-5 lp-sm:inline-block lp-sm:text-[13px] lp-md:mr-0 lp-md:block"
            >
              {tagline}
            </p>
            <LandingButton
              asChild
              className="mt-3.75 min-h-11.75 px-6 text-[14px] lp-sm:mt-5 lp-sm:min-h-[50px] lp-sm:text-[15px] lp-md:mt-3.25"
            >
              <a href="#quote" onClick={() => setService(service)}>
                Get a quote like this
                <LandingIcon name="sparkle" />
              </a>
            </LandingButton>
          </Reveal>
        </div>
      </LandingContainer>
    </section>
  );
}
