import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface MapPickerProps {
  onLocationSelect?: (lat: number, lng: number) => void;
  initialLat?: number;
  initialLng?: number;
  height?: string;
}

export function MapPicker({ 
  onLocationSelect, 
  initialLat = 37.7749, 
  initialLng = -122.4194,
  height = "400px"
}: MapPickerProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([initialLat, initialLng], 13);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const customIcon = L.divIcon({
      className: "custom-marker",
      html: `<div style="color: #1e88e5; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));"><svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });

    const marker = L.marker([initialLat, initialLng], { icon: customIcon, draggable: true }).addTo(map);
    markerRef.current = marker;

    marker.on("dragend", () => {
      const pos = marker.getLatLng();
      setSelectedLocation({ lat: pos.lat, lng: pos.lng });
      onLocationSelect?.(pos.lat, pos.lng);
    });

    map.on("click", (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      marker.setLatLng([lat, lng]);
      setSelectedLocation({ lat, lng });
      onLocationSelect?.(lat, lng);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [initialLat, initialLng, onLocationSelect]);

  return (
    <Card data-testid="map-picker">
      <CardContent className="p-0">
        <div 
          ref={mapContainerRef} 
          style={{ height, width: "100%" }}
          className="rounded-lg overflow-hidden"
        />
        {selectedLocation && (
          <div className="p-4 border-t flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">
              Selected: {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
