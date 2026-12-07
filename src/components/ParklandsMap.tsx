import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Plus,
  Minus,
  RotateCcw,
  Copy,
  Check,
  ExternalLink,
  MapPin,
  Layers,
  Radar,
} from 'lucide-react';
import { LANDMARKS, PRACTICE_INFO } from '../data/compassData';
import { copyToClipboard } from '../utils/clipboard';

type LayerMode = 'street' | 'satellite';

const INITIAL_CENTER: [number, number] = [
  PRACTICE_INFO.coordinatesLat,
  PRACTICE_INFO.coordinatesLng,
];
const INITIAL_ZOOM = 15;

function createPinIcon(isPrimary: boolean) {
  const bg = isPrimary ? '#0A2342' : '#FFFFFF';
  const border = isPrimary ? '#D2A74E' : '#0A2342';
  const dot = isPrimary ? '#D2A74E' : '#0A2342';

  return L.divIcon({
    className: 'custom-compass-pin',
    html: `<div style="width:28px;height:28px;border-radius:9999px;background:${bg};border:2.5px solid ${border};display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(10,35,66,0.28);cursor:pointer;"><span style="width:8px;height:8px;border-radius:9999px;background:${dot};display:block;"></span></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

export function ParklandsMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const streetLayerRef = useRef<L.TileLayer | null>(null);
  const satelliteLayerRef = useRef<L.TileLayer | null>(null);
  const zoneCircleRef = useRef<L.Circle | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  const [layerMode, setLayerMode] = useState<LayerMode>('street');
  const [showZone, setShowZone] = useState<boolean>(true);
  const [activeLandmarkId, setActiveLandmarkId] = useState<string>(LANDMARKS[0].id);
  const [copiedCoords, setCopiedCoords] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: INITIAL_CENTER,
      zoom: INITIAL_ZOOM,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    const streetLayer = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }
    );

    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri',
      }
    );

    streetLayer.addTo(map);

    const zoneCircle = L.circle(INITIAL_CENTER, {
      radius: 1000,
      color: '#0A2342',
      weight: 1.5,
      dashArray: '5 5',
      fillColor: '#0A2342',
      fillOpacity: 0.08,
    }).addTo(map);

    LANDMARKS.forEach((lm, idx) => {
      const marker = L.marker([lm.lat, lm.lng], {
        icon: createPinIcon(idx === 0),
        title: lm.name,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:180px;">
          <p style="margin:0 0 4px;font-weight:600;color:#0A2342;font-size:13px;">${lm.name}</p>
          <p style="margin:0;color:#4E5D6C;font-size:12px;line-height:1.4;">${lm.subtitle}</p>
        </div>`
      );

      marker.on('click', () => {
        setActiveLandmarkId(lm.id);
      });

      markersRef.current[lm.id] = marker;
    });

    mapRef.current = map;
    streetLayerRef.current = streetLayer;
    satelliteLayerRef.current = satelliteLayer;
    zoneCircleRef.current = zoneCircle;

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const street = streetLayerRef.current;
    const satellite = satelliteLayerRef.current;
    if (!map || !street || !satellite) return;

    if (layerMode === 'street') {
      if (map.hasLayer(satellite)) map.removeLayer(satellite);
      if (!map.hasLayer(street)) map.addLayer(street);
    } else {
      if (map.hasLayer(street)) map.removeLayer(street);
      if (!map.hasLayer(satellite)) map.addLayer(satellite);
    }
  }, [layerMode]);

  useEffect(() => {
    const map = mapRef.current;
    const zone = zoneCircleRef.current;
    if (!map || !zone) return;

    if (showZone) {
      if (!map.hasLayer(zone)) zone.addTo(map);
    } else {
      if (map.hasLayer(zone)) map.removeLayer(zone);
    }
  }, [showZone]);

  function handleZoomIn() {
    mapRef.current?.zoomIn();
  }

  function handleZoomOut() {
    mapRef.current?.zoomOut();
  }

  function handleReset() {
    const map = mapRef.current;
    if (!map) return;
    map.setView(INITIAL_CENTER, INITIAL_ZOOM, { animate: true });
    setActiveLandmarkId(LANDMARKS[0].id);
    markersRef.current[LANDMARKS[0].id]?.openPopup();
  }

  function focusLandmark(id: string) {
    const map = mapRef.current;
    const lm = LANDMARKS.find((item) => item.id === id);
    if (!map || !lm) return;
    setActiveLandmarkId(id);
    map.setView([lm.lat, lm.lng], 15, { animate: true });
    markersRef.current[id]?.openPopup();
  }

  async function handleCopyCoords() {
    const ok = await copyToClipboard(
      `${PRACTICE_INFO.coordinatesLat}, ${PRACTICE_INFO.coordinatesLng}`
    );
    if (ok) {
      setCopiedCoords(true);
      setTimeout(() => setCopiedCoords(false), 1800);
    }
  }

  return (
    <div className="bg-white border border-[#DFDBD0] rounded-md overflow-hidden">
      {/* Top Map Toolbar */}
      <div className="px-4 py-3 border-b border-[#DFDBD0] bg-[#F2EFE7] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#0A2342]" strokeWidth={1.75} aria-hidden="true" />
          <div
            className="inline-flex rounded-md border border-[#DFDBD0] bg-white p-0.5"
            role="group"
            aria-label="Map layer mode"
          >
            <button
              type="button"
              onClick={() => setLayerMode('street')}
              aria-pressed={layerMode === 'street'}
              className={`min-h-[36px] px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                layerMode === 'street'
                  ? 'bg-[#0A2342] text-[#FAF8F3]'
                  : 'text-[#4E5D6C] hover:text-[#0D1B2A]'
              }`}
            >
              Street Map
            </button>
            <button
              type="button"
              onClick={() => setLayerMode('satellite')}
              aria-pressed={layerMode === 'satellite'}
              className={`min-h-[36px] px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                layerMode === 'satellite'
                  ? 'bg-[#0A2342] text-[#FAF8F3]'
                  : 'text-[#4E5D6C] hover:text-[#0D1B2A]'
              }`}
            >
              Satellite
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowZone((prev) => !prev)}
          aria-pressed={showZone}
          className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
            showZone
              ? 'bg-[#0A2342] text-[#FAF8F3] border-[#0A2342]'
              : 'bg-white text-[#0D1B2A] border-[#DFDBD0] hover:bg-[#FAF8F3]'
          }`}
        >
          <Radar className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>1 km Meeting Zone</span>
        </button>
      </div>

      {/* Interactive Map Canvas */}
      <div className="relative w-full h-[320px] sm:h-[360px]">
        <div
          ref={containerRef}
          className="w-full h-full z-0"
          aria-label="Interactive map of Parklands, Nairobi and nearby landmarks"
        />

        {/* Compact Zoom & Reset Controls */}
        <div
          className="absolute top-3 right-3 z-[400] flex flex-col gap-1 bg-white border border-[#DFDBD0] rounded-md p-1 shadow-sm"
          role="group"
          aria-label="Map zoom controls"
        >
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded hover:bg-[#F2EFE7] text-[#0D1B2A] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded hover:bg-[#F2EFE7] text-[#0D1B2A] transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset map center to Parklands"
            title="Reset view"
            className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded border-t border-[#DFDBD0] hover:bg-[#F2EFE7] text-[#0D1B2A] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quick Landmarks Strip */}
      <div className="p-4 border-t border-[#DFDBD0] space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#4E5D6C]">
          Quick Parklands &amp; Academic Landmarks
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {LANDMARKS.map((lm) => {
            const isActive = activeLandmarkId === lm.id;
            return (
              <button
                key={lm.id}
                type="button"
                onClick={() => focusLandmark(lm.id)}
                className={`min-h-[44px] text-left px-3 py-2 rounded-md border transition-colors cursor-pointer flex items-start gap-2 ${
                  isActive
                    ? 'border-[#0A2342] bg-[#F2EFE7]'
                    : 'border-[#DFDBD0] bg-white hover:bg-[#FAF8F3]'
                }`}
              >
                <MapPin
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    isActive ? 'text-[#0A2342]' : 'text-[#4E5D6C]'
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-[#0D1B2A] truncate">
                    {lm.name}
                  </span>
                  <span className="block text-[11px] text-[#4E5D6C] truncate">
                    {lm.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* GPS Coordinates & Google Maps Directions Footer */}
        <div className="pt-3 border-t border-[#DFDBD0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#4E5D6C] tabular-nums">
              GPS: {PRACTICE_INFO.coordinatesText}
            </span>
            <button
              type="button"
              onClick={handleCopyCoords}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border border-[#DFDBD0] rounded hover:border-[#0A2342] text-[#0D1B2A] transition-colors cursor-pointer"
            >
              {copiedCoords ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#157A3B]" strokeWidth={2} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy GPS</span>
                </>
              )}
            </button>
          </div>

          <a
            href={PRACTICE_INFO.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-medium text-[#0A2342] hover:underline"
          >
            <span>Open Directions in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
