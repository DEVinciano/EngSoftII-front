import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  Polyline,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { type LatLngExpression } from "leaflet";
import { useEffect, useState } from "react";

interface MapProps {
  start?: [number, number];
  end?: [number, number];
}

function ChangeView({
  center,
  zoom,
}: {
  center: LatLngExpression;
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom);
  }, [center, zoom, map]);
  return null;
}

function RouteLine({
  start,
  end,
}: {
  start: [number, number];
  end: [number, number];
}) {
  const [route, setRoute] = useState<[number, number][]>([]);

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`,
        );
        const data = await response.json();
        if (data.routes && data.routes[0]) {
          const coordinates = data.routes[0].geometry.coordinates.map(
            (coord: [number, number]) =>
              [coord[1], coord[0]] as [number, number],
          );
          setRoute(coordinates);
        }
      } catch (error) {
        console.error("Route error:", error);
      }
    };

    fetchRoute();
  }, [start, end]);

  return route.length > 0 ? (
    <Polyline positions={route} color="#135bec" weight={5} opacity={0.7} />
  ) : null;
}

function MapComponent({ start, end }: MapProps) {
  // Use initial position or start point
  const position: LatLngExpression = end
    ? [end[0], end[1]]
    : start
      ? [start[0], start[1]]
      : [-24.0053, -46.4011];

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    >
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <ChangeView center={position} zoom={13} />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {start && (
          <Marker position={start}>
            <Popup>Início</Popup>
          </Marker>
        )}

        {end && (
          <Marker position={end}>
            <Popup>Destino</Popup>
          </Marker>
        )}

        {start && end && <RouteLine start={start} end={end} />}
      </MapContainer>
    </div>
  );
}

export default MapComponent;
