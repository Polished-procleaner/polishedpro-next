// Geocoding for the service-area check, via OpenStreetMap Nominatim.
// Usage policy (https://operations.osmfoundation.org/policies/nominatim/):
// at most one request per second, cache results, no search-as-you-type.

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const MIN_INTERVAL_MS = 1000;

const cache = new Map();
let queue = Promise.resolve();
let lastRequestAt = 0;

export class GeocodeError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code; // "not_found" | "network"
  }
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true }
    );
  });
}

// Runs requests one after another, at least MIN_INTERVAL_MS apart.
function throttled(task, signal) {
  const run = queue.then(async () => {
    if (signal?.aborted) throw signal.reason;
    await wait(Math.max(0, lastRequestAt + MIN_INTERVAL_MS - Date.now()), signal);
    lastRequestAt = Date.now();
    return task();
  });
  // Keep the queue alive whatever this request does.
  queue = run.catch(() => {});
  return run;
}

/**
 * Looks up a US five-digit ZIP code or a city name.
 * Resolves to { lat, lon, label, isZip }; rejects with GeocodeError,
 * or with an AbortError when `signal` is aborted.
 */
export async function geocodeArea(area, { signal } = {}) {
  const isZip = /^\d{5}$/.test(area);
  const key = area.toLowerCase();
  if (cache.has(key)) return cache.get(key);

  const params = new URLSearchParams({
    format: "jsonv2",
    countrycodes: "us",
    limit: "1",
    addressdetails: "1",
    "accept-language": "en",
  });
  if (isZip) params.set("postalcode", area);
  else params.set("q", area);

  const results = await throttled(async () => {
    let response;
    try {
      response = await fetch(`${NOMINATIM_URL}?${params}`, {
        signal,
        headers: { Accept: "application/json" },
      });
    } catch (error) {
      if (error?.name === "AbortError") throw error;
      throw new GeocodeError("network", "Could not reach the map service.");
    }
    if (!response.ok) {
      throw new GeocodeError("network", `Map service error (${response.status}).`);
    }
    return response.json();
  }, signal);

  const hit = Array.isArray(results) ? results[0] : null;
  const lat = Number(hit?.lat);
  const lon = Number(hit?.lon);
  if (!hit || !Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new GeocodeError("not_found", "Location not found.");
  }

  const address = hit.address ?? {};
  const place = address.city || address.town || address.village || address.hamlet || address.county;
  const state = address.state;
  const label = isZip
    ? [area, [place, state].filter(Boolean).join(", ")].filter(Boolean).join(" · ")
    : [place || hit.name || area, state].filter(Boolean).join(", ");

  const result = { lat, lon, label, isZip };
  cache.set(key, result);
  return result;
}
