"use client";

import { useEffect, useRef, useState } from "react";
import type * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cartoTiles } from "@/lib/basemap";

/**
 * Edmonton, dark and warm. A non-interactive Leaflet map on CARTO dark-matter
 * tiles, framed on the whole city (the Anthony Henday ring with St. Albert and
 * Sherwood Park at the edges), with the street grid tinted toward the brand
 * gold.
 *
 * Deliberately no zones or shapes. A hand-drawn area went stale (it showed
 * "North and South Edmonton"), and a live delivery-area shape read as "most of
 * the city is excluded". The message here is the whole city: every part of
 * Edmonton is where Taeam is headed.
 */

const EDMONTON_BOUNDS: [number, number][] = [
  [53.39, -113.71], // south-west, past the Henday at Windermere
  [53.68, -113.22], // north-east, St. Albert to Sherwood Park
];

function ensureMapStyles() {
  if (document.getElementById("tz-launch-map-styles")) return;
  const s = document.createElement("style");
  s.id = "tz-launch-map-styles";
  // sepia + hue-rotate turns the grey street grid a warm gold; brightness and
  // contrast keep the background near-black so it sits in the noir panel.
  s.textContent = `
    .tz-map .leaflet-container{background:#0f0f0f;cursor:default;pointer-events:none;}
    .tz-map .leaflet-tile-pane{filter:sepia(1) saturate(2.6) hue-rotate(-12deg) brightness(1.35) contrast(1.3);}
  `;
  document.head.appendChild(s);
}

export function LaunchZonesMap({ className }: { className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  // The map sits well below the fold; don't pay for leaflet + tiles until the
  // visitor is actually scrolling toward it.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!el.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !el.current) return;
    let cancelled = false;
    ensureMapStyles();

    import("leaflet").then((leaflet) => {
      const Lmod =
        (leaflet as unknown as { default?: typeof L }).default ??
        (leaflet as unknown as typeof L);
      if (cancelled || !el.current) return;

      // Fully decorative: every interaction off, pointer events killed in CSS.
      const map = Lmod.map(el.current, {
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        keyboard: false,
        touchZoom: false,
        zoomSnap: 0.25,
      });

      Lmod.tileLayer(cartoTiles("dark_all"), {
        subdomains: "abcd",
        maxZoom: 20,
      }).addTo(map);

      map.fitBounds(EDMONTON_BOUNDS, { padding: [8, 8] });

      mapRef.current = map;
      requestAnimationFrame(() => map.invalidateSize());
    });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [visible]);

  return (
    <div
      className={`tz-map relative ${className ?? ""}`}
      role="img"
      aria-label="Map of Edmonton"
    >
      <div ref={el} className="h-full w-full" />
      {/* Vignette: sinks the tile edges into the noir panel so the map reads
          as part of the section, not an embedded widget. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[500] shadow-[inset_0_0_44px_12px_rgba(15,15,15,0.7)]"
      />
      <span className="pointer-events-none absolute bottom-1.5 right-2.5 z-[500] text-[9px] text-white/25">
        © OpenStreetMap · © CARTO
      </span>
    </div>
  );
}
