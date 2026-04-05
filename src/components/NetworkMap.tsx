import { useState, useCallback, useEffect, useMemo } from 'react';
import { APIProvider, Map, AdvancedMarker, useMap } from '@vis.gl/react-google-maps';
import { Hotel } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MapPin, Navigation, AlertTriangle } from 'lucide-react';

const GOOGLE_MAPS_API_KEY:string = 'AIzaSyBbgdGhBLueBsk0wpRAqPhT_ps0UL2-swk';

interface NetworkMapProps {
  hotels: Hotel[];
}

const statusColors: Record<string, string> = {
  operational: '#22c55e',
  warning: '#f59e0b',
  emergency: '#ef4444',
};

function haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestOperational(emergency: Hotel, hotels: Hotel[]): Hotel | null {
  let nearest: Hotel | null = null;
  let minDist = Infinity;
  for (const h of hotels) {
    if (h.id === emergency.id || h.status === 'emergency') continue;
    if (h.availableRooms === 0) continue;
    const d = haversineDistance(emergency.lat, emergency.lng, h.lat, h.lng);
    if (d < minDist) {
      minDist = d;
      nearest = h;
    }
  }
  return nearest;
}

function DirectionsRenderer({ origin, destination }: { origin: Hotel; destination: Hotel }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    const directionsService = new (window as any).google.maps.DirectionsService();
    const directionsRenderer = new (window as any).google.maps.DirectionsRenderer({
      map,
      suppressMarkers: true,
      polylineOptions: {
        strokeColor: '#ef4444',
        strokeWeight: 4,
        strokeOpacity: 0.8,
      },
    });

    directionsService.route(
      {
        origin: { lat: origin.lat, lng: origin.lng },
        destination: { lat: destination.lat, lng: destination.lng },
        travelMode: (window as any).google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === 'OK' && result) {
          directionsRenderer.setDirections(result);
        }
      }
    );

    return () => {
      directionsRenderer.setMap(null);
    };
  }, [map, origin, destination]);

  return null;
}

function MarkerContent({ hotel, isSelected, onClick }: { hotel: Hotel; isSelected: boolean; onClick: () => void }) {
  const color = statusColors[hotel.status];
  return (
    <div className="cursor-pointer relative group" onClick={onClick}>
      {hotel.status === 'emergency' && (
        <div className="absolute -inset-2 rounded-full animate-ping opacity-40" style={{ backgroundColor: color }} />
      )}
      <div
        className={cn(
          'flex items-center gap-1.5 rounded-full px-2.5 py-1.5 border shadow-lg transition-transform',
          isSelected ? 'scale-110' : 'hover:scale-105'
        )}
        style={{
          backgroundColor: `${color}20`,
          borderColor: `${color}80`,
          color,
        }}
      >
        {hotel.status === 'emergency' ? (
          <AlertTriangle className="h-3.5 w-3.5" />
        ) : (
          <MapPin className="h-3.5 w-3.5" />
        )}
        <span className="text-xs font-mono font-bold whitespace-nowrap" style={{ color: '#fff' }}>
          {hotel.name}
        </span>
      </div>
    </div>
  );
}

const NetworkMap = ({ hotels }: NetworkMapProps) => {
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  const emergencyHotels = useMemo(() => hotels.filter((h) => h.status === 'emergency'), [hotels]);

  const directionPairs = useMemo(() => {
    return emergencyHotels
      .map((eh) => {
        const nearest = findNearestOperational(eh, hotels);
        return nearest ? { origin: eh, destination: nearest } : null;
      })
      .filter(Boolean) as { origin: Hotel; destination: Hotel }[];
  }, [emergencyHotels, hotels]);

  const center = useMemo(() => {
    const avgLat = hotels.reduce((s, h) => s + h.lat, 0) / hotels.length;
    const avgLng = hotels.reduce((s, h) => s + h.lng, 0) / hotels.length;
    return { lat: avgLat, lng: avgLng };
  }, [hotels]);

  const handleMarkerClick = useCallback((hotel: Hotel) => {
    setSelectedHotel((prev) => (prev?.id === hotel.id ? null : hotel));
  }, []);

  const nearest = selectedHotel ? findNearestOperational(selectedHotel, hotels) : null;

  if (GOOGLE_MAPS_API_KEY === 'YOUR_API_KEY') {
    return (
      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-sm font-mono font-bold text-muted-foreground tracking-widest mb-4">
          NETWORK MAP
        </h2>
        <div className="rounded-lg bg-secondary/50 border border-border flex items-center justify-center h-[400px]">
          <div className="text-center space-y-3 max-w-md px-6">
            <MapPin className="h-10 w-10 text-muted-foreground mx-auto" />
            <p className="text-sm text-muted-foreground font-mono">
              Google Maps API key required. Open{' '}
              <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-foreground">
                src/components/NetworkMap.tsx
              </code>{' '}
              and replace <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-foreground">YOUR_API_KEY</code>{' '}
              with your key.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-mono font-bold text-muted-foreground tracking-widest">
          NETWORK MAP
        </h2>
        <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-safe" /> Operational
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-warning" /> Warning
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emergency" /> Emergency
          </span>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden border border-border h-[400px] relative">
        <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
          <Map
            defaultCenter={center}
            defaultZoom={14}
            mapId="amnm-network-map"
            gestureHandling="greedy"
            disableDefaultUI={false}
            style={{ width: '100%', height: '100%' }}
          >
            {hotels.map((hotel) => (
              <AdvancedMarker key={hotel.id} position={{ lat: hotel.lat, lng: hotel.lng }}>
                <MarkerContent
                  hotel={hotel}
                  isSelected={selectedHotel?.id === hotel.id}
                  onClick={() => handleMarkerClick(hotel)}
                />
              </AdvancedMarker>
            ))}

            {directionPairs.map((pair) => (
              <DirectionsRenderer key={pair.origin.id} origin={pair.origin} destination={pair.destination} />
            ))}
          </Map>
        </APIProvider>

        {/* Info overlay for selected hotel */}
        {selectedHotel && (
          <div className="absolute bottom-3 left-3 right-3 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 max-w-sm">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold text-card-foreground">{selectedHotel.name}</h3>
                <span
                  className={cn(
                    'text-[10px] font-mono font-bold px-1.5 py-0.5 rounded',
                    selectedHotel.status === 'emergency' && 'bg-emergency/20 text-emergency',
                    selectedHotel.status === 'warning' && 'bg-warning/20 text-warning',
                    selectedHotel.status === 'operational' && 'bg-safe/20 text-safe'
                  )}
                >
                  {selectedHotel.status.toUpperCase()}
                </span>
              </div>
              <button
                onClick={() => setSelectedHotel(null)}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs font-mono text-muted-foreground">
              <div>
                <p className="text-[10px]">Rooms</p>
                <p className="text-card-foreground font-semibold">
                  {selectedHotel.availableRooms}/{selectedHotel.totalRooms}
                </p>
              </div>
              <div>
                <p className="text-[10px]">Staff</p>
                <p className="text-card-foreground font-semibold">{selectedHotel.staffOnDuty}</p>
              </div>
              <div>
                <p className="text-[10px]">Capacity</p>
                <p className="text-card-foreground font-semibold">{selectedHotel.capacity}</p>
              </div>
            </div>
            {selectedHotel.status === 'emergency' && nearest && (
              <div className="mt-2 pt-2 border-t border-border flex items-center gap-2 text-xs font-mono">
                <Navigation className="h-3 w-3 text-safe" />
                <span className="text-safe">Nearest help: {nearest.name}</span>
                <span className="text-muted-foreground">
                  ({haversineDistance(selectedHotel.lat, selectedHotel.lng, nearest.lat, nearest.lng).toFixed(1)} km)
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NetworkMap;
