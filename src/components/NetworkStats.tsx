import { Hotel } from '@/lib/types';
import { cn } from '@/lib/utils';
import { BedDouble, Users, Shield, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';

interface NetworkStatsProps {
  hotels: Hotel[];
}

const NetworkStats = ({ hotels }: NetworkStatsProps) => {
  const totalRooms = hotels.reduce((acc, h) => acc + h.availableRooms, 0);
  const totalStaff = hotels.reduce((acc, h) => acc + h.staffOnDuty, 0);
  const totalMedKits = hotels.reduce((acc, h) => acc + h.resources.medicalKits, 0);
  const totalWater = hotels.reduce((acc, h) => acc + h.resources.waterSupply, 0);

  const stats = [
    { label: 'ROOMS AVAILABLE', value: totalRooms, icon: BedDouble, color: 'text-safe' },
    { label: 'STAFF ACTIVE', value: totalStaff, icon: Users, color: 'text-info' },
    { label: 'MED KITS', value: totalMedKits, icon: Shield, color: 'text-warning' },
    { label: 'WATER (L)', value: totalWater.toLocaleString(), icon: Droplets, color: 'text-info' },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="rounded-lg border bg-card p-3 flex items-center gap-3"
        >
          <stat.icon className={cn("h-5 w-5", stat.color)} />
          <div>
            <p className="text-lg font-mono font-bold text-card-foreground">{stat.value}</p>
            <p className="text-[10px] font-mono text-muted-foreground tracking-wider">{stat.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};



export default NetworkStats;
