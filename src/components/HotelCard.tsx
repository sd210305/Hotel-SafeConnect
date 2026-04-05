import { Hotel } from '@/lib/types';
import { Users, BedDouble, Activity, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HotelCardProps {
  hotel: Hotel;
  index: number;
}

const statusConfig = {
  operational: { label: 'OPERATIONAL', className: 'bg-safe/10 text-safe border-safe/30' },
  warning: { label: 'WARNING', className: 'bg-warning/10 text-warning border-warning/30' },
  emergency: { label: 'EMERGENCY', className: 'bg-emergency/10 text-emergency border-emergency/30 pulse-emergency' },
};

const HotelCard = ({ hotel, index }: HotelCardProps) => {
  const status = statusConfig[hotel.status];
  const roomPercent = Math.round((hotel.availableRooms / hotel.totalRooms) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={cn(
        "rounded-lg border bg-card p-4 transition-all hover:border-muted-foreground/30",
        hotel.status === 'emergency' && "border-emergency/40 pulse-emergency"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-sm text-card-foreground">{hotel.name}</h3>
          <p className="text-xs text-muted-foreground font-mono">{hotel.distance}</p>
        </div>
        <span className={cn("text-[10px] font-mono font-bold px-2 py-0.5 rounded border", status.className)}>
          {status.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center gap-2">
          <BedDouble className="h-3.5 w-3.5 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Rooms</p>
            <p className="text-sm font-mono font-semibold text-card-foreground">
              {hotel.availableRooms}<span className="text-muted-foreground">/{hotel.totalRooms}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Staff</p>
            <p className="text-sm font-mono font-semibold text-card-foreground">{hotel.staffOnDuty}</p>
          </div>
        </div>
      </div>

      {/* Room availability bar */}
      <div className="mb-2">
        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${roomPercent}%` }}
            transition={{ delay: index * 0.08 + 0.3, duration: 0.6 }}
            className={cn(
              "h-full rounded-full",
              roomPercent > 50 ? "bg-safe" : roomPercent > 20 ? "bg-warning" : "bg-emergency"
            )}
          />
        </div>
        <p className="text-[10px] text-muted-foreground font-mono mt-1">{roomPercent}% available</p>
      </div>

      <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
        <div className="flex items-center gap-1">
          <Activity className="h-3 w-3" />
          <span>MED:{hotel.resources.medicalKits} EXT:{hotel.resources.fireExtinguishers}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          <span>{hotel.lastPing}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default HotelCard;
