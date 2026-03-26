'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Box } from '@mui/material';

// Fix leaflet default icon issue in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to recenter map when lat/lon change
function MapCenterUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function WeatherMap({ lat, lon }: { lat: number; lon: number }) {
  const [radarPath, setRadarPath] = useState<string | null>(null);

  useEffect(() => {
    // Fetch latest radar paths from RainViewer
    fetch('https://api.rainviewer.com/public/weather-maps.json')
      .then(res => res.json())
      .then(data => {
        if (data?.radar?.past?.length > 0) {
          const latest = data.radar.past[data.radar.past.length - 1].path;
          setRadarPath(data.host + latest);
        }
      })
      .catch(err => console.error("Failed to fetch rainviewer data", err));
  }, []);

  return (
    <Box sx={{ height: 300, width: '100%', borderRadius: 3, overflow: 'hidden', position: 'relative', zIndex: 0 }}>
      {typeof window !== 'undefined' && lat && lon && (
        <MapContainer
          center={[lat, lon]}
          zoom={7}
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%' }}
        >
          {/* Base OpenStreetMap Layer */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* RainViewer Radar Overlay */}
          {radarPath && (
            <TileLayer
              attribution='&copy; <a href="https://rainviewer.com" target="_blank">RainViewer</a>'
              url={`${radarPath}/256/{z}/{x}/{y}/2/1_1.png`}
              opacity={0.65}
            />
          )}

          <Marker position={[lat, lon]}>
            <Popup>Current Location</Popup>
          </Marker>
          <MapCenterUpdater center={[lat, lon]} />
        </MapContainer>
      )}
    </Box>
  );
}
