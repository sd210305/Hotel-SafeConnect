import { useState } from 'react';
import NetworkHeader from '@/components/NetworkHeader';
import HotelCard from '@/components/HotelCard';
import AlertPanel from '@/components/AlertPanel';
import ResponsePanel from '@/components/ResponsePanel';
import EmergencyTrigger from '@/components/EmergencyTrigger';
import NetworkStats from '@/components/NetworkStats';
import NetworkMap from '@/components/NetworkMap';
import { hotels, activeAlerts as initialAlerts, responseActions } from '@/lib/mockData';
import { EmergencyAlert } from '@/lib/types';
import { toast } from 'sonner';

const Index = () => {
  const [alerts, setAlerts] = useState<EmergencyAlert[]>(initialAlerts);

  const handleAcknowledge = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a))
    );
    toast.success('Alert acknowledged', {
      description: 'Response teams have been notified.',
    });
  };

  const handleTrigger = (type: string) => {
    const newAlert: EmergencyAlert = {
      id: `a-${Date.now()}`,
      hotelId: 'h1',
      hotelName: 'Grand Marina Hotel',
      type: type as EmergencyAlert['type'],
      severity: 'high',
      peopleAffected: 0,
      message: `Emergency ${type} alert triggered from Grand Marina Hotel. All nearby hotels notified.`,
      timestamp: 'Just now',
      acknowledged: false,
    };
    setAlerts((prev) => [newAlert, ...prev]);
    toast.error('EMERGENCY BROADCAST SENT', {
      description: `${type.toUpperCase()} alert sent to ${hotels.length - 1} nearby hotels.`,
    });
  };

  const activeAlertCount = alerts.filter((a) => !a.acknowledged).length;

  return (
    <div className="min-h-screen bg-background scanline">
      <NetworkHeader
        totalHotels={hotels.length}
        activeAlerts={activeAlertCount}
        networkStatus="online"
      />

      <main className="p-6 space-y-6 max-w-[1600px] mx-auto">
        <NetworkStats hotels={hotels} />
        <NetworkMap hotels={hotels} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Hotel Grid */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-mono font-bold text-muted-foreground tracking-widest">
              CONNECTED HOTELS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {hotels.map((hotel, index) => (
                <HotelCard key={hotel.id} hotel={hotel} index={index} />
              ))}
            </div>
          </div>

          {/* Right: Alerts & Actions */}
          <div className="space-y-4">
            <EmergencyTrigger onTrigger={handleTrigger} />
            <AlertPanel alerts={alerts} onAcknowledge={handleAcknowledge} />
            <ResponsePanel responses={responseActions} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
