"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { HQ_MAPS_URL } from "./data";

// 4301 S Flamingo Rd, Davie, FL 33330
const HQ_LATLNG = [26.0631, -80.3117];
const MILE = 1609.34;
// The two dashed rings around HQ from the original map design: the inner one is
// the area we serve, the outer one "nearby" (see the legend). At INITIAL_ZOOM
// they are about the same size on screen as in the design.
const SERVICE_RINGS = [
  { miles: 30, fillOpacity: 0.12 },
  { miles: 55, fillOpacity: 0.06 },
];
const RING_STYLE = {
  color: "#1fc97c",
  opacity: 0.9,
  weight: 2.5,
  dashArray: "5 9",
  fillColor: "#8ce5b6",
  interactive: false,
};
const INITIAL_ZOOM = 9;
const ZIP_ZOOM = 13;
const CITY_ZOOM = 12;

const HQ_ICON_HTML = `
  <a href="${HQ_MAPS_URL}" target="_blank" rel="noopener noreferrer"
     class="flex items-center gap-2 text-[11px] font-[750] whitespace-nowrap text-lp-ink lp-sm:text-[12px] lp-md:text-[14px]">
    <span aria-hidden="true" class="relative block size-6 shrink-0 rounded-full border-[3px] border-white bg-[#00cc72] shadow-[0_0_0_10px_#92eac780]">
      <span class="absolute -inset-0.75 animate-ping rounded-full bg-[#00cc72] opacity-60 motion-reduce:animate-none"></span>
    </span>
    <span class="rounded-[5px] bg-[#ffffffd9] px-1.25 py-0.5">PolishedPro HQ</span>
  </a>`;

const SEARCH_ICON_HTML = `
  <span aria-hidden="true" class="block size-5 rounded-full border-[3px] border-white bg-lp-blue shadow-[0_0_0_8px_#087fb933]"></span>`;

// Map centre that puts `latlng` in the middle of the part of the map the overlay
// card (e.g. the area form) leaves visible: beside it on wider screens, below it
// on narrow ones.
function visibleCenter(map, latlng, zoom, overlaySelector) {
  const overlay = overlaySelector && document.querySelector(overlaySelector);
  if (!overlay) return latlng;
  const mapRect = map.getContainer().getBoundingClientRect();
  const box = overlay.getBoundingClientRect();
  const spansWidth = box.width > mapRect.width * 0.6;
  const left = spansWidth ? 0 : Math.max(0, box.right - mapRect.left);
  const top = spansWidth ? Math.max(0, box.bottom - mapRect.top) : 0;
  if (left >= mapRect.width || top >= mapRect.height) return latlng;
  return map.unproject(map.project(latlng, zoom).subtract([left / 2, top / 2]), zoom);
}

export default function ServiceAreaMap({ location, overlaySelector, className }) {
  const containerRef = useRef(null);
  const leafletRef = useRef(null); // { L, map }
  const searchMarkerRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Create the map once, in the browser only (Leaflet needs `window`).
  useEffect(() => {
    let cancelled = false;
    let map;
    let resizeObserver;

    import("leaflet").then(({ default: L }) => {
      if (cancelled || !containerRef.current) return;

      map = L.map(containerRef.current, {
        center: HQ_LATLNG,
        zoom: INITIAL_ZOOM,
        scrollWheelZoom: false, // don't hijack page scrolling
        dragging: !L.Browser.mobile, // let one-finger swipes scroll the page
        attributionControl: false,
        zoomControl: false,
      });

      // Top-left is under the area form. Below lp-sm the form spans the whole
      // top of the map, so rely on pinch-zoom there instead.
      if (window.matchMedia("(min-width: 37.5rem)").matches) {
        L.control.zoom({ position: "topright" }).addTo(map);
      }

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      }).addTo(map);
      L.control.attribution({ position: "bottomleft", prefix: false }).addTo(map);

      SERVICE_RINGS.forEach(({ miles, fillOpacity }) =>
        L.circle(HQ_LATLNG, { ...RING_STYLE, radius: miles * MILE, fillOpacity }).addTo(map)
      );

      // Like the design: HQ and its rings sit in the part of the map the form leaves visible.
      map.setView(visibleCenter(map, HQ_LATLNG, INITIAL_ZOOM, overlaySelector), INITIAL_ZOOM, {
        animate: false,
      });

      L.marker(HQ_LATLNG, {
        keyboard: false, // the link inside the icon is the focus target
        icon: L.divIcon({
          className: "",
          html: HQ_ICON_HTML,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        }),
        zIndexOffset: 100,
      }).addTo(map);

      // The section animates in and changes size across breakpoints.
      resizeObserver = new ResizeObserver(() => map.invalidateSize());
      resizeObserver.observe(containerRef.current);

      leafletRef.current = { L, map };
      setReady(true);
    });

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      map?.remove();
      leafletRef.current = null;
      searchMarkerRef.current = null;
      setReady(false);
    };
  }, [overlaySelector]);

  // Move the marker and the view to the searched location.
  useEffect(() => {
    if (!ready || !location || !leafletRef.current) return;
    const { L, map } = leafletRef.current;
    const latlng = [location.lat, location.lon];

    if (!searchMarkerRef.current) {
      searchMarkerRef.current = L.marker(latlng, {
        keyboard: false,
        icon: L.divIcon({
          className: "",
          html: SEARCH_ICON_HTML,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        }),
        zIndexOffset: 200,
      }).addTo(map);
    } else {
      searchMarkerRef.current.setLatLng(latlng);
    }

    searchMarkerRef.current
      .unbindTooltip()
      .bindTooltip(location.label, { permanent: true, direction: "top", offset: [0, -12] });

    const zoom = location.isZip ? ZIP_ZOOM : CITY_ZOOM;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    map.flyTo(visibleCenter(map, latlng, zoom, overlaySelector), zoom, {
      animate: !reduceMotion,
      duration: 1.2,
    });
  }, [ready, location, overlaySelector]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Service-area map with PolishedPro headquarters in Davie, Florida"
      className={className}
      style={{ background: "transparent" }}
    />
  );
}
