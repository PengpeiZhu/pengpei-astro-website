import { useEffect, useRef, useState, type PointerEvent } from "react";
import { assetPath } from "../lib/site-path";
import type { Locale } from "../lib/locales";

export type MapCity = { id: string; name: string; lat: number; lon: number; count: number };
export type MapView = { lat: number; lon: number; zoom: number };
export const worldView: MapView = { lat: 13, lon: 0, zoom: 1 };

const maxZoom = 32;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const longitudeLines = [-180, -150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150, 180];
const latitudeLines = [-60, -30, 0, 30, 60];

type Props = {
  locale: Locale;
  cities: MapCity[];
  selectedCities: string[];
  view: MapView;
  onView: (view: MapView) => void;
  onSelect: (ids: string[]) => void;
  onReset: () => void;
  t: (key: string) => string;
};

export default function InstituteAtlas({ locale, cities, selectedCities, view, onView, onSelect, onReset, t }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; view: MapView } | null>(null);
  const [size, setSize] = useState({ width: 720, height: 350 });

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setSize({ width, height });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const { width, height } = size;
  const baseScale = Math.min((width - 20) / 360, (height - 24) / 148);
  const scale = baseScale * view.zoom;
  const x = (lon: number) => (lon - view.lon) * scale + width / 2;
  const y = (lat: number) => (view.lat - lat) * scale + height / 2;

  // Cluster in screen pixels so neighboring cities can separate as the visitor zooms in.
  const markers: { x: number; y: number; count: number; cities: MapCity[] }[] = [];
  for (const city of cities) {
    const px = x(city.lon), py = y(city.lat);
    if (px < 0 || px > width || py < 0 || py > height) continue;
    const group = markers.find(m => Math.hypot(m.x - px, m.y - py) < 34);
    if (group) {
      const size = group.cities.length + 1;
      group.x += (px - group.x) / size;
      group.y += (py - group.y) / size;
      group.count += city.count;
      group.cities.push(city);
    } else {
      markers.push({ x: px, y: py, count: city.count, cities: [city] });
    }
  }

  function selectMarker(group: MapCity[]) {
    const lons = group.map(c => c.lon), lats = group.map(c => c.lat);
    const west = Math.min(...lons), east = Math.max(...lons);
    const south = Math.min(...lats), north = Math.max(...lats);
    const fitScale = Math.min((width - 80) / Math.max(8, east - west), (height - 80) / Math.max(8, north - south));
    const zoom = group.length === 1 ? Math.max(view.zoom, 5) : clamp(fitScale / baseScale, view.zoom, maxZoom);
    onView({ lon: (west + east) / 2, lat: (north + south) / 2, zoom });
    onSelect(group.map(city => city.id));
  }

  function zoomBy(factor: number) {
    const zoom = clamp(view.zoom * factor, 1, maxZoom);
    onView(zoom === 1 ? worldView : { ...view, zoom });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary || view.zoom === 1 || (event.target as Element).closest("button")) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, view };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    onView({
      lon: clamp(start.view.lon - (event.clientX - start.x) / scale, -180, 180),
      lat: clamp(start.view.lat + (event.clientY - start.y) / scale, -72, 84),
      zoom: start.view.zoom,
    });
  }

  return <figure className="atlas-figure">
    <div className="atlas-frame" data-zoomed={view.zoom > 1} ref={frame}
      onPointerDown={startDrag} onPointerMove={moveDrag} onLostPointerCapture={() => { drag.current = null; }}>
      <svg className="atlas-basemap" viewBox={"0 0 " + width + " " + height} aria-hidden="true">
        <g stroke="#c4d2cf" strokeWidth=".7">
          {longitudeLines.map(lon => <line key={lon} x1={x(lon)} x2={x(lon)} y1={y(90)} y2={y(-90)} />)}
          {latitudeLines.map(lat => <line key={lat} x1={x(-180)} x2={x(180)} y1={y(lat)} y2={y(lat)} />)}
        </g>
        <image href={assetPath("/maps/world.svg")} x={x(-180)} y={y(90)} width={360 * scale} height={180 * scale} />
      </svg>
      <div className="atlas-pins" role="group" aria-label={t("Institutes on the map")}>
        {markers.map(marker => {
          const names = marker.cities.map(c => c.name).join(locale === "en" ? ", " : "、");
          const label = names + " · " + marker.count + " " + t(marker.count === 1 ? "institute" : "institutes");
          const selected = marker.cities.some(c => selectedCities.includes(c.id));
          return <button type="button" className="atlas-pin" key={marker.cities.map(c => c.id).join("/")}
            style={{ left: marker.x, top: marker.y }} data-single={marker.count === 1} aria-pressed={selected}
            aria-label={label} title={label} onClick={() => selectMarker(marker.cities)}>
            <span aria-hidden="true">{marker.count > 1 ? marker.count : ""}</span>
          </button>;
        })}
      </div>
    </div>
    <div className="atlas-navigation" role="group" aria-label={t("Map controls")}>
      <div className="atlas-zoom">
        <button type="button" onClick={() => zoomBy(1.8)} disabled={view.zoom >= maxZoom} title={t("Zoom in")} aria-label={t("Zoom in")}>+</button>
        <button type="button" onClick={() => zoomBy(1 / 1.8)} disabled={view.zoom <= 1} title={t("Zoom out")} aria-label={t("Zoom out")}>−</button>
      </div>
      <button type="button" className="atlas-world" onClick={onReset}>{t("World view")}</button>
    </div>
    <figcaption className="atlas-caption">
      <span>{t("Dots mark institutes. Numbers group nearby institutes.")}</span>
      <span><a href="https://www.naturalearthdata.com/" target="_blank" rel="noreferrer">Natural Earth</a> · <a href="https://www.geonames.org/" target="_blank" rel="noreferrer">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>)</span>
    </figcaption>
  </figure>;
}
