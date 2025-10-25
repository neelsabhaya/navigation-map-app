'use client';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, Polyline } from 'react-leaflet';
import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import '@/lib/leaflet-icon-fix';
import L from 'leaflet';

const blueIcon = new L.Icon({
  iconUrl: 'https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@master/img/marker-icon-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [32, 52],
  iconAnchor: [16, 52],
  popupAnchor: [1, -30],
  shadowSize: [52, 52]
});
const redIcon = new L.Icon({
  iconUrl: 'https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [32, 52],
  iconAnchor: [16, 52],
  popupAnchor: [1, -30],
  shadowSize: [52, 52]
});

function ClickHandler({ onPointSelect }) {
  useMapEvents({
    click(e) {
      onPointSelect({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });
  return null;
}

export default function Map({ center = [40.7128, -74.0060], startPoint, endPoint, onPointSelect, route, altRoutes }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  const toLatLng = coords => coords.map(([lng, lat]) => [lat, lng]);

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
      className="map-container"
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
        minZoom={3}
      />
      <ClickHandler onPointSelect={onPointSelect} />

      {startPoint && (
        <Marker position={[startPoint.lat, startPoint.lng]} icon={blueIcon}>
          <Popup>
            <span className="font-semibold text-blue-700">Start Point</span>
          </Popup>
        </Marker>
      )}
      {endPoint && (
        <Marker position={[endPoint.lat, endPoint.lng]} icon={redIcon}>
          <Popup>
            <span className="font-semibold text-red-700">Destination</span>
          </Popup>
        </Marker>
      )}

      {route && (
        <Polyline positions={toLatLng(route.geometry)} color="blue" weight={6} opacity={0.8} />
      )}
      {altRoutes && altRoutes.map((alt, i) => (
        <Polyline
          key={i}
          positions={toLatLng(alt.geometry)}
          color={i === 0 ? 'green' : 'orange'}
          weight={4}
          opacity={0.5}
          dashArray="8"
        />
      ))}
    </MapContainer>
  );
}
