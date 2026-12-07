"use client";

import { useEffect, useRef, useState } from "react";
import type * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cartoTiles } from "@/lib/basemap";

/**
 * The real Edmonton region, dark. A non-interactive Leaflet map on CARTO
 * dark-matter tiles, with where Taeam delivers TODAY drawn as one glowing gold
 * shape, translucent so the street grid shows through.
 *
 * The shape is not hand-drawn. It comes live from the database function
 * `website_delivery_area()` (migration 20261206_01): the merged delivery
 * circle around every customer-visible, non-test restaurant, using the same
 * road-distance rule checkout enforces. So it grows on its own as kitchens
 * join in new parts of the region; nothing here needs editing when that
 * happens. If the call fails, a fallback circle around the first partner
 * kitchen (Barcelos Gateway) is drawn instead.
 *
 * The frame is fixed on the wider region (St. Albert, Sherwood Park and Leduc
 * all in view, named by the basemap's own labels), so the gap between "today"
 * and "the whole metro" is visible and the gold visibly spreads as it fills in.
 */

const REGION_BOUNDS: [number, number][] = [
  [53.25, -113.72], // south-west, past Leduc
  [53.68, -113.22], // north-east, past St. Albert and Sherwood Park
];

// Fallback only: 15 km by road (straight line x 1.3) around Barcelos Gateway,
// which is what the live function returned on 2026-12-06.
const FALLBACK_CENTER: [number, number] = [53.470395, -113.491433];
const FALLBACK_RADIUS_M = (15 / 1.3) * 1000;

type GeoJsonArea =
  | { type: "Polygon"; coordinates: number[][][] }
  | { type: "MultiPolygon"; coordinates: number[][][][] };

async function fetchDeliveryArea(): Promise<GeoJsonArea | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const res = await fetch(`${url}/rest/v1/rpc/website_delivery_area`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: "{}",
  });
  if (!res.ok) return null;
  const body = (await res.json()) as { area?: GeoJsonArea | null };
  const area = body?.area;
  if (!area || (area.type !== "Polygon" && area.type !== "MultiPolygon")) {
    return null;
  }
  return area;
}

/** GeoJSON [lng, lat] rings → Leaflet [lat, lng] polygons. */
function toLeafletPolygons(area: GeoJsonArea): [number, number][][][] {
  const polys = area.type === "Polygon" ? [area.coordinates] : area.coordinates;
  return polys.map((rings) =>
    rings.map((ring) =>
      ring
        .filter((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]))
        .map((p) => [p[1], p[0]] as [number, number]),
    ),
  );
}

function ensureZoneStyles() {
  if (document.getElementById("tz-launch-map-styles")) return;
  const s = document.createElement("style");
  s.id = "tz-launch-map-styles";
  s.textContent = `
    .tz-map .leaflet-container{background:#0f0f0f;cursor:default;pointer-events:none;}
    .tz-map .leaflet-tile-pane{filter:brightness(1.22) contrast(1.14) saturate(.65);}
    .tz-zone-label{display:inline-block;transform:translate(-50%,-50%);color:#eea742;font-family:var(--font-sans),system-ui,sans-serif;font-weight:800;font-size:10px;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;text-shadow:0 1px 2px rgba(0,0,0,.8);}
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
    ensureZoneStyles();

    Promise.all([
      import("leaflet"),
      fetchDeliveryArea().catch(() => null),
    ]).then(([leaflet, area]) => {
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

      const style = {
        color: "#eea742",
        weight: 2,
        fillColor: "#eea742",
        fillOpacity: 0.14,
      };

      const shape = area
        ? Lmod.polygon(toLeafletPolygons(area), style)
        : Lmod.circle(FALLBACK_CENTER, { ...style, radius: FALLBACK_RADIUS_M });
      shape.addTo(map);

      map.fitBounds(REGION_BOUNDS, { padding: [16, 16] });

      // Label the gold where it is, after the frame is set. With one shape the
      // label sits at its middle; with several, at the middle of the largest.
      const target =
        shape instanceof Lmod.Polygon
          ? largestPart(Lmod, shape)
          : shape.getBounds();
      Lmod.marker(target.getCenter(), {
        interactive: false,
        icon: Lmod.divIcon({
          className: "",
          iconSize: [0, 0],
          html: `<span class="tz-zone-label">Delivering now</span>`,
        }),
      }).addTo(map);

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
      aria-label="Map of the Edmonton region. The gold area shows where Taeam delivers today."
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

/** Bounds of the biggest outer ring, so the label never lands in a sliver. */
function largestPart(Lmod: typeof L, poly: L.Polygon): L.LatLngBounds {
  const latlngs = poly.getLatLngs() as L.LatLng[][] | L.LatLng[][][];
  const outers: L.LatLng[][] = Array.isArray(latlngs[0]?.[0])
    ? (latlngs as L.LatLng[][][]).map((p) => p[0])
    : [(latlngs as L.LatLng[][])[0]];
  let best = Lmod.latLngBounds(outers[0]);
  let bestSize = 0;
  for (const ring of outers) {
    const b = Lmod.latLngBounds(ring);
    const size =
      (b.getNorth() - b.getSouth()) * (b.getEast() - b.getWest());
    if (size > bestSize) {
      best = b;
      bestSize = size;
    }
  }
  return best;
}
